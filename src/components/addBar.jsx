import { useRef } from "react";

export default function Addbar({ fungsiTransfer }) {
    const inputList = useRef(null);

    function listAdd() {
        if (inputList.current.value === "") {
            alert("Isikan tugas kamu")
            return
        } else {
            let dataInput = inputList.current.value
             fungsiTransfer((el) => [...el, { tasks: dataInput, isComplete: false }]);
             inputList.current.value = ""
        }
        
    }


    return (
        <>

            <section id="addBar" className="flex min-sm:flex-nowrap flex-wrap items-center gap-3.5 w-full  bg-white border border-muted rounded-2xl p-3.5">
                <input ref={inputList} type="text" id="addList" className="w-full py-3.5 px-4 bg-gray-100/30 border border-muted rounded-4xl" placeholder="Contoh: Belajar Coding" />

                <button type="button" className="flex items-center gap-3 text-xl bg-primary text-white min-w-40 rounded-full py-3.5 px-4 transition-all ease-in-out duration-200 hover:bg-primary-hover" onClick={listAdd}>
                    <span className="material-symbols-rounded text-2xl">
                        add
                    </span>
                    Add Taks
                </button>
            </section>

        </>
    )
}