import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Select from 'react-select';
import { BsStars } from "react-icons/bs";
import { HiOutlineCode } from "react-icons/hi";
import Editor from '@monaco-editor/react';
import { IoCloseSharp, IoCopy } from "react-icons/io5";
import { PiExportBold } from "react-icons/pi";
import { ImNewTab } from "react-icons/im";
import { FiRefreshCcw } from "react-icons/fi";
import { GoogleGenAI } from "@google/genai";
import { ClipLoader, RingLoader, SyncLoader } from "react-spinners";
import { toast } from "react-toastify";

const Home = () => {
    const options = [
        { value: 'html-css', label: 'HTML + CSS' },
        { value: 'html-tailwind', label: 'HTML + Tailwind CSS' },
        { value: 'html-bootstrap', label: 'HTML + BOOTSTRAP' },
        { value: 'html-css-js', label: 'HTML + CSS + JS' },
        { value: 'html-tailwind-bootstrap', label: 'HTML + Tailwind CSS + BOOTSTRAP' },
    ];

    const [outputScreen, setOutputScreen] = useState(false);
    const [tab, setTab] = useState(1);
    const [prompt, setPrompt] = useState("");
    const [frameWork, setFrameWork] = useState(options[0]);
    const [code, setCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [isNewTabOpen, setIsNewTabOpen] = useState(false);

    function extractCode(response) {
        const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
        return match ? match[1].trim() : response.trim();
    }

    console.log(import.meta.env.GEMINI_API_KEY);
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

    async function getResponse() {
        if (!prompt) {
            toast.error("please enter some prompt");
            return;
        }
        setLoading(true);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are an experienced programmer with expertise in web development and UI/UX design. You create modern, animated, and fully responsive UI components. You are highly skilled in HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, React, Next.js, Vue.js, Angular, and more.

Now, generate a UI component for: ${prompt}  
Framework to use: ${frameWork.value}  

Requirements:  
- The code must be clean, well-structured, and easy to understand.  
- Optimize for SEO where applicable.  
- Focus on creating a modern, animated, and responsive UI design.
- Include high-quality hover effects, shadows, animations, colors, and typography.  
- Return ONLY the code, formatted properly in **Markdown fenced code blocks**.  
- Do NOT include explanations, text, comments, or anything else besides the code.  
- And give the whole code in a single HTML file.`,
        });
        console.log(response.text);
        setCode(extractCode(response.text));
        setOutputScreen(true);
        setLoading(false);
    }

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(code);
            toast.success("Code copied to clipboard")
        } catch (err) {
            console.error('Failed to copy: ', err);
            toast.error("Failed to copy")
        }
    }

    const downloadFile = () => {
        const fileName = "componentAI-code.html";
        const blob = new Blob([code], { type: "text/plain" });
        let url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);
        toast.success("File downloaded")
    }

    return (
        <>
            <Navbar />
            <div className="flex flex-col lg:flex-row items-stretch justify-between w-full gap-y-4 md:px-8 md:gap-16 2xl:px-10">
                <div className="left w-full lg:w-[100vh] h-auto bg-[#141319] mt-6 p-4 shadow-[0px_4px_18px_19px_rgba(33,_77,_158,_0.98)] mb-4 rounded-xl">
                    <h3 className="text-2xl font-semibold bg-gradient-to-l from-yellow-500 via-blue-500 to-indigo-500 text-transparent bg-clip-text">
                        AI Component Generator
                    </h3>
                    <p className="text-md mt-2 text-gray-300">Describe Your Idea and Let AI Craft Your Component</p>
                    <p className="text-md font-semibold mt-6">Choose Framework</p>
                    <Select
                        className='mt-3'
                        options={options}
                        value={frameWork}
                        styles={{
                            control: (base) => ({
                                ...base,
                                backgroundColor: "#111",
                                borderColor: "#333",
                                color: "#fff",
                                boxShadow: "none",
                                "&:hover": { borderColor: "#555" }
                            }),
                            menu: (base) => ({
                                ...base,
                                backgroundColor: "#111",
                                color: "#fff"
                            }),
                            option: (base, state) => ({
                                ...base,
                                backgroundColor: state.isSelected
                                    ? "#333"
                                    : state.isFocused
                                        ? "#222"
                                        : "#111",
                                color: "#fff",
                                "&:active": { backgroundColor: "#444" }
                            }),
                            singleValue: (base) => ({ ...base, color: "#fff" }),
                            placeholder: (base) => ({ ...base, color: "#aaa" }),
                            input: (base) => ({ ...base, color: "#fff" })
                        }}
                        onChange={(selected) => setFrameWork(selected)}
                    />
                    <p className="text-md font-semibold mt-8">Describe your component</p>
                    <textarea className="w-full min-h-52 mt-4 bg-[#090908] resize-none border border-gray-600 rounded-xl p-2 text-sm sm:text-base"
                        style={{
                            background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(226, 232, 240, 0.15), transparent 70%), #000000",
                        }}
                        onChange={(e) => { setPrompt(e.target.value) }}
                        value={prompt}
                        placeholder="enter the description of component here"
                    ></textarea>
                    <button
                        className="flex items-center p-4 rounded-lg bg-gradient-to-bl from-[#0f172a] via-[#1e1a78] to-[#0f172a] mt-3 w-32 ml-auto gap-2"
                        onClick={getResponse}>
                        {
                            loading === true ?
                                <span className="text-center">
                                    <SyncLoader color="#fff" size={7} margin={3} className="ml-6" speedMultiplier={0.7} />
                                </span> :
                                <>
                                    <i><BsStars /></i>
                                    Generate
                                </>
                        }
                    </button>
                </div>

                <div className="right relative flex flex-col w-full lg:w-[100vh] sm:h-auto  bg-[#141319] mt-6 shadow-[0px_4px_18px_19px_rgba(165,_39,_255,_0.48)] mb-4 rounded-xl">
                    {
                        outputScreen === false ?
                            <>
                                {
                                    loading === true ?
                                        <div className="loader absolute left-0 top-0 w-full h-full flex items-center justify-center bg-[rgb(0,0,0,1)]">
                                            <RingLoader color="#4d0e80" size={80} />
                                        </div> : ""
                                }
                                <div className="skeleton w-full h-full flex flex-col items-center justify-center p-4">
                                    <div className="circle flex items-center justify-center text-4xl p-6 w-18 h-18 rounded-full bg-gradient-to-r from-purple-700 to-purple-900">
                                        <HiOutlineCode />
                                    </div>
                                    <p className="text-md text-gray-400 mt-4 text-center">Your Component & Code will be displayed here</p>
                                </div>
                            </> :
                            <>
                                <div className="top w-full h-16 bg-[#17171C] flex items-center px-4 gap-4">
                                    <button
                                        className={`btn w-1/2 h-1/2 px-2 rounded-xl cursor-pointer transition-all ${tab === 1 ? "bg-[#333]" : ""}`}
                                        onClick={() => { setTab(1) }}>
                                        Code
                                    </button>
                                    <button
                                        className={`btn w-1/2 h-1/2 px-2 rounded-xl cursor-pointer transition-all ${tab === 2 ? "bg-[#333]" : ""}`}
                                        onClick={() => { setTab(2) }}>
                                        Preview
                                    </button>
                                </div>
                                <div className="top-2 bg-[#17171C] flex flex-wrap items-center justify-between px-4 gap-4">
                                    <p className="font-bold">Code Editor</p>
                                    <div className="right flex flex-wrap items-center gap-4 mb-2">
                                        {
                                            tab === 1 ?
                                                <>
                                                    <button
                                                        className="copy flex items-center justify-center px-4 h-10 rounded-xl border border-zinc-800 gap-2 hover:bg-[#333] transition-all"
                                                        onClick={copyCode}>
                                                        <IoCopy />Copy
                                                    </button>
                                                    <button
                                                        className="export flex items-center justify-center px-4 h-10 rounded-xl border border-zinc-800 gap-2 hover:bg-[#333] transition-all"
                                                        onClick={downloadFile}>
                                                        <PiExportBold />Export
                                                    </button>
                                                </>
                                                :
                                                <>
                                                    <button
                                                        className="newTab flex items-center justify-center px-6 h-10 rounded-xl border border-zinc-800 gap-2 hover:bg-[#333] transition-all"
                                                        onClick={() => { setIsNewTabOpen(true) }}>
                                                        <ImNewTab />Expand Preview
                                                    </button>
                                                    <button
                                                        className="refresh flex items-center justify-center px-4 h-10 rounded-xl border border-zinc-800 gap-2 hover:bg-[#333] transition-all"
                                                        onClick={getResponse}>
                                                        <FiRefreshCcw />Refresh
                                                    </button>
                                                </>
                                        }
                                    </div>
                                </div>
                                <div className="editor h-[63vh] overflow-auto">
                                    {
                                        tab === 1 ?
                                            <Editor value={code} height="100%" width="100%" theme="vs-dark" language="html" defaultValue="" options={{
                                                minimap: { enabled: false }
                                            }} className="rounded-b-xl overflow-hidden" /> :
                                            <iframe srcDoc={code} className="preview w-full h-full bg-white text-black" />
                                    }
                                </div>
                            </>
                    }
                </div>
            </div >

            {
                isNewTabOpen &&
                <div className="container fixed top-0 left-0 right-0 bottom-0 bg-white w-screen h-screen z-50 overflow-auto">
                    <div className="top-0 w-full h-16 flex items-center justify-between px-6">
                        <p className="font-bold text-black">Preview</p>
                        <button className="copy w-10 h-10 rounded-xl border border-zinc-700 flex items-center justify-center transition-all hover:bg-gray-400"
                            onClick={() => { setIsNewTabOpen(false) }}>
                            <IoCloseSharp color="#000" />
                        </button>
                    </div>
                    <iframe srcDoc={code} className="w-full h-full" />
                </div>
            }
        </>
    )
}

export default Home;








