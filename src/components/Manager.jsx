import React, { useRef, useState,useEffect} from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const notify = () => toast("Saved Successfully!");
    const eyeRef = useRef(null);
    const [hide, setHide] = useState(true);
    const [visiblePasswords, setVisiblePasswords] = useState({});
    const [saved, setSaved] = useState([]);
    const [password, setPassword] = useState({ id: "", site: "", username: "", password: "" });
const getData=async()=>{
    const a=await fetch("http://localhost:3000/");
    const data=await a.json();
    setSaved(data);
}
useEffect(() => {
    getData();
}, [saved]);

    const handleEye = () => {
        setHide(!hide);
    }
    const togglePassword = (id) => {
        setVisiblePasswords((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };
    const handleUsername = (e) => {
        setPassword({ ...password, username: e.target.value });
    }
    const handlesite = (e) => {
        setPassword({ ...password, site: e.target.value });
    }
    const handlePassword = (e) => {
        setPassword({ ...password, password: e.target.value });
    }
    const handleSave = async() => {
        if (password.site === "" || password.username === "" || password.password === "") {
            alert("Please fill all the fields");
            return;
        }
        let uid=uuidv4();
        notify();
        const newPassword = { ...password, id:uid }; // ✅ correct way
        let send=await fetch("http://localhost:3000/",{
            method:"POST", 
            headers: {
                'Content-Type': 'application/json'
            },
            body:JSON.stringify(newPassword)
        });
        setSaved([...saved, newPassword]);
        console.log(saved);
        setPassword({ id: "", site: "", username: "", password: "" });
    }
    const handleDelete = async(item) => {
        const newSaved = saved.filter((p) => p.id !== item.id);
        setSaved(newSaved);
        await fetch(`http://localhost:3000/`,{
            method:"DELETE",
            headers: {
                'Content-Type': 'application/json'
            },
            body:JSON.stringify({id:item.id})
        });
        setVisiblePasswords((prev) => {
        const updated = { ...prev };
        delete updated[item.id]; // remove deleted ID
        return updated;
    });
    }

    const handleEdit = (item) => {
        handleDelete(item);
        setPassword({ id: item.id, site: item.site, username: item.username, password: item.password });
    }
    const handleCopy = (copy) => {
        navigator.clipboard.writeText(copy);
        toast("Copied to clipboard!");
    }
    return (
        <div className='min-h-screen'>
            <ToastContainer />


            <div className='flex flex-col items-center m-auto justify-center mt-20 gap-6 w-[70vw]'>
                <div className='text-center'>
                    <h2 className=' text-2xl font-bold '>Bhoolaa...</h2>
                    <h3>your own password manager</h3>
                </div>
                <input className="w-full border border-green-500 rounded-full px-3 py-1" placeholder='Enter site URL' type="text" value={password.site} onChange={(e) => handlesite(e)} onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleSave();
                    }
                }} />
                <div className='w-full flex justify-between gap-7'>

                    <input className="w-full border border-green-500 rounded-full px-3 py-1" placeholder='Enter Username' type="text" name='username' value={password.username} onChange={(e) => handleUsername(e)} onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSave();
                        }
                    }} />
                    <div className='relative'>

                        <input className=" border border-green-500 rounded-full px-3 py-1" placeholder='Enter Password' value={password.password} type={(hide) ? "password" : "text"} onChange={(e) => handlePassword(e)} onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSave();
                            }
                        }} />
                        <img ref={eyeRef} onClick={() => { handleEye() }} className='absolute right-3 top-2 h-5 ' src={hide ? "src/assets/hidden.png" : "src/assets/eye.png"} alt="" />
                    </div>

                </div>
                <button onClick={() => handleSave()} className=' flex justify-between items-center rounded-full px-4 py-2 gap-1 text-sm bg-green-500 text-white font-bold hover:cursor-pointer hover:bg-green-600 transition'>
                    <lord-icon
                        src="https://cdn.lordicon.com/zhgkkdks.json"
                        trigger="hover"
                        colors="primary:#ffffff"
                        style={{ width: "20px", height: "20px" }}>
                    </lord-icon>Save</button>

            </div>
            <div>

                <h3 className='flex  flex-col m-auto mt-10 gap-6 w-[70vw] font-bold text-lg'>Your Passwords</h3>
                <div className='flex  flex-col items-center m-auto justify-center mt-5 gap-6 w-[70vw]'>



                    {saved.length === 0 && <h3 className=' text-center mt-5 '>No passwords saved yet</h3>}
                    {saved.length > 0 &&
                        <table class="table-auto w-full mt-5 rounded-lg overflow-hidden text-sm mb-32">
                            <thead>
                                <tr>
                                    <th className=' w-[40%] bg-green-800 text-white py-2'>Site</th>
                                    <th className=' w-[25%]  bg-green-800 text-white py-2'>Username</th>
                                    <th className=' w-[20%]  bg-green-800 text-white py-2'>Password</th>
                                    <th className='  bg-green-800 text-white py-2'>Action</th>

                                </tr>
                            </thead>
                            <tbody className='text-center bg-green-100 py-8'>
                                {saved.map((item) => (
                                    <tr key={item.id} >
                                        <td className="py-2 "><div className='flex justify-center items-center gap-2 hover:underline'><a href={`https://${item.site}`} target="_blank">{item.site}</a> <img onClick={() => handleCopy(item.site)} className='w-[15px] h-[15px] cursor-pointer' src="src\assets\copy.png" alt="" srcset="" /></div></td>
                                        <td className="py-2"><div className='flex justify-center items-center gap-2'>{item.username} <img onClick={() => handleCopy(item.username)} className='w-[15px] h-[15px] cursor-pointer' src="src\assets\copy.png" alt="" srcset="" /></div></td>

                                        <td className="py-2"><div className='flex justify-center items-center gap-2'>{visiblePasswords[item.id] ? item.password : "********"}<img onClick={() => togglePassword(item.id)}
                                            className="h-4 cursor-pointer"
                                            src={visiblePasswords[item.id] ? "src/assets/eye.png" : "src/assets/hidden.png"}
                                            alt="toggle visibility" srcset="" /> <img onClick={() => handleCopy(item.password)} className='w-[15px] h-[15px] cursor-pointer' src="src\assets\copy.png" alt="" srcset="" /> </div></td>

                                        <td className="py-2 flex justify-center items-center gap-2">
                                            <img onClick={() => handleEdit(item)} className='w-[16px] h-[15px] cursor-pointer' src="src\assets\editing.png" alt="" />
                                            <img onClick={() => handleDelete(item)} className='w-[12px] h-[15px] cursor-pointer' src="src\assets\trash-bin.png" alt="" /></td>
                                    </tr>))}


                            </tbody>
                        </table>

                    }

                </div>


            </div>


        </div>
    )
}

export default Manager
