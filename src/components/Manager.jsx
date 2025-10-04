import { useRef, useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);
  const [hoveredRowId, setHoveredRowId] = useState(null);

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    console.log(passwords);
    setPasswordArray(passwords);
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const [isCross, setIsCross] = useState(true);
  const showPassword = () => {
    if (ref.current) {
      setIsCross(!isCross);
    }
  };

  const savePassword = async () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {
      // Await the fetch to ensure it completes before proceeding
      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: uuidv4() }),
      });

      // Clear the form and refresh the passwords from the database
      setForm({ site: "", username: "", password: "" });
      getPasswords();
    } else {
      toast.error("All fields must be at least 4 characters long!");
    }
  };
  const deletePassword = async (id) => {
    if (window.confirm("Do you really want to delete this password?")) {
      const newPasswordArray = passwordArray.filter((item) => item.id !== id);
      setPasswordArray(newPasswordArray);
      await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      // localStorage.setItem("passwords", JSON.stringify(newPasswordArray));
      toast.success("Deleted the password", {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  const editPassword = (id) => {
    console.log("deleting passwrod with id", id);
    setForm({ ...passwordArray.filter((item) => item.id === id)[0], id: id });
    setPasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard", {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
  };

  return (
    <div>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        style={{ bottom: 30 }}
      />

      <div className="md:mx-auto mx-6 max-w-4xl mt-8">
        <h1 className="text-4xl">
          <span className="text-violet-500">&lt;</span>
          <span className="text-gray-200">Pass</span>
          <span className="text-violet-500">OP/&gt;</span>
        </h1>
        <p className="text-gray-300">Your own password manager.</p>
        <div className="text-white flex flex-col py-4 gap-2">
          <input
            value={form.site}
            onChange={handleChange}
            className="rounded-lg border border-gray-800 py-2 px-4"
            type=""
            name="site"
            placeholder="Website URL"
          />
          <div className="flex md:flex-row flex-col justify-between gap-2">
            <input
              value={form.username}
              onChange={handleChange}
              className="rounded-lg border border-gray-800 py-2 px-4 w-full "
              type="text"
              name="username"
              placeholder="Username"
            />
            <div className="relative w-full">
              <input
                value={form.password}
                onChange={handleChange}
                className="rounded-lg border border-gray-800 py-2 px-4 w-full h-full"
                type={isCross ? "password" : "text"}
                name="password"
                placeholder="Password"
              />
              <span
                className="absolute right-0 top-0 flex justify-center cursor-pointer "
                onClick={showPassword}
              >
                <lord-icon
                  ref={ref}
                  className="invert mr-2 mt-2"
                  src="https://cdn.lordicon.com/dicvhxpz.json"
                  state={isCross ? "hover-cross" : ""}
                  trigger="hover"
                  colors="primary:#121331,secondary:#000000"
                  style={{ width: 24 }}
                ></lord-icon>
              </span>
            </div>
            <button
              onClick={savePassword}
              className="flex justify-center items-center bg-violet-950 rounded-lg md:w-fit w-full px-4 py-2 text-gray-300 hover:bg-violet-900 gap-2"
            >
              <lord-icon
                className="invert opacity-70"
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="hover"
              ></lord-icon>
              <span className="text-sm font-bold">Add</span>
            </button>
          </div>
          <div className="passwords">
            <h2 className="text-xl font-bold py-4">Your Passwords</h2>
            {passwordArray.length === 0 && (
              <div className="text-gray-300">Save Your First Password!</div>
            )}
            {passwordArray.length != 0 && (
              <table className="table-auto md:w-full w-fit rounded-lg overflow-hidden">
                <thead className="bg-violet-950/80 text-gray-300 w-full">
                  <tr>
                    <th className="py-2">Site</th>
                    <th className="py-2">Username</th>
                    <th className="py-2">Password</th>
                    <th className="py-2 w-0">Actions</th>
                  </tr>
                </thead>

                <tbody className="bg-violet-900/20 text-gray-200">
                  {passwordArray.map((item, index) => {
                    return (
                      <tr key={index}>
                        <td className="py-2 text-left pl-6 border border-gray-800">
                          <a href="{item.site}" target="_blank">
                            {item.site}
                          </a>
                        </td>
                        <td className="py-2 text-left px-6 border border-gray-800">
                          <div
                            className="cursor-pointer"
                            onClick={() => {
                              copyText(item.username);
                            }}
                          >
                            {item.username}
                          </div>
                        </td>
                        <td
                          className="py-2 text-left px-6 border border-gray-800"
                          onMouseEnter={() => setHoveredRowId(item.id)}
                          onMouseLeave={() => setHoveredRowId(null)}
                        >
                          <div
                            className="cursor-pointer "
                            onClick={() => {
                              copyText(item.password);
                            }}
                          >
                            {hoveredRowId === item.id
                              ? item.password
                              : "•".repeat(item.password.length)}
                          </div>
                        </td>
                        <td className="py-2 px-6 border border-gray-800 flex gap-4 text-center">
                          <div
                            className="invert opacity-80 h-8 cursor-pointer"
                            onClick={() => {
                              deletePassword(item.id);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/xyfswyxf.json"
                              trigger="hover"
                              style={{ width: 20 }}
                            ></lord-icon>
                          </div>
                          <div
                            className="invert opacity-80 h-8 translate-y-[1px] cursor-pointer"
                            onClick={() => {
                              editPassword(item.id);
                            }}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/qawxkplz.json"
                              trigger="hover"
                              style={{ width: 22 }}
                            ></lord-icon>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manager;
