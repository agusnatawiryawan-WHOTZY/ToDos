import { useContext } from "react"
import { useState } from "react"
import { ProvideData, TodoContext } from "../dataProviderContext"
import ListContainer from "./listContainer"
import Addbar from "./addBar"

export default function MainSection() {
    const { array, setArray } = useContext(TodoContext)
    const [arrayFilter, setArrayFilter] = useState("All")

    let arFilter = [];
    const arrayAktif = array.filter((prevObj) => prevObj.isComplete === false)
    const arrayComplete = array.filter((prevObj) => prevObj.isComplete === true)

    function notif(filter) {
        if (filter === "Complete") {
            alert("Ups.. Tugasmu Belum Selesai, Kerjakan Tugasmu !!!😒")
        } else {
            alert("Yeyy tugasmu sudah selesai semua !!!👌")
        }
        setArrayFilter("All")
    }

    if (arrayFilter === "Complete" && array.length > 0) {
        arrayComplete.length > 0 ? arFilter = arrayComplete : notif("Complete")

    } else if (arrayFilter === "Aktive" && array.length > 0) {
        arrayAktif.length > 0 ? arFilter = arrayAktif : notif("Aktive")
    } else {
        arFilter = array
    }

    function list() {

        let output = ""
        if (array !== null && array.length !== 0) {
            output = <ListContainer array={array} arrFilter={arFilter} transfer={setArray} />
        } else {
            output = <>
                <h2 className="text-primary text-2xl font-semibold">Belum ada tugas nih! </h2>
                <h4 className="text-sm">Yuk, mulai catat hal-hal yang ingin kamu selesaikan hari ini.</h4>
            </>
        }
        return output;
    }

    return (

        <>
            <Addbar fungsiTransfer={setArray} />
            <section id="mainContainer" className="flex flex-col bg-white border gap-4 border-muted rounded-xl p-4">
                <div className="headerContainer flex items-center gap-3 justify-between flex-wrap ">
                    <div className="flexHeadLeft flex items-center gap-2.5">
                        <h3 className="text-xl font-semibold text-primary">Tasks</h3>
                        <span className="p-2 bg-gray-100 rounded-xl text-sm">
                            {array.length} Items
                        </span>
                    </div>

                    <div className="flexHeadRight flex gap-2 border rounded-2xl border-muted ">
                        <button type="button" id="filterAll" className={`${arrayFilter === "All" ? 'bg-primary text-white' : ''} transition-all duration-200 hover:bg-primary hover:text-white min-w-4 p-3 rounded-2xl`} onClick={() => setArrayFilter("All")}>
                            All
                        </button>
                        <button type="button" id="active" className={`${arrayFilter === "Aktive" ? 'bg-primary text-white' : ''} transition-all duration-200 hover:bg-primary hover:text-white min-w-4 p-3 rounded-2xl`} onClick={() => setArrayFilter("Aktive")}>
                            Active
                        </button>
                        <button type="button" id="Completed" className={`${arrayFilter === "Complete" ? 'bg-primary text-white' : ''} transition-all duration-200 hover:bg-primary hover:text-white min-w-4 p-3 rounded-2xl`} onClick={() => setArrayFilter("Complete")}>
                            Completed
                        </button>
                    </div>

                </div>

                <div className="containerList flex flex-col text-center ">
                    {list()}
                </div>
            </section>
        </>

    )
}