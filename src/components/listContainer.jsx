
export default function ListContainer({ array, arrFilter, transfer }) {
    let arrayMap =""

    if(arrFilter.length > 0){
        arrayMap = arrFilter
    }else{
        arrayMap = array
    }


    function chekedListener(indexLine) {
        transfer((prevArr) => prevArr.map((item, i) => i === indexLine ? { ...item, isComplete: !item.isComplete } : item))
    }

    function deleteList(indexDelete) {
        transfer((el) => el.filter((element, i) => i !== indexDelete));
    }


    return (
        <>
            {
                arrayMap.map((element, index) => (
                    <section id="listContent" className="flex items-center justify-between gap-6 p-4 border-y border-muted" key={index}>

                        <div className="flexLeftList flex items-center gap-3.5">
                            <input type="checkbox" id="listDoneCheck" className="bg-primary text-white w-4 h-4" checked={element.isComplete} onChange={() => chekedListener(index)} />
                            <h4 className={`text-lg ${element.isComplete === true ? 'line-through' : ''}`}> {element.tasks}</h4>
                        </div>

                        <div className="flexRightList flex items-center gap-2">

                            <button type="button" id="editBtn" className="bg-none border-none p-1">
                                <span className="material-symbols-rounded text-xl">
                                    edit
                                </span>
                            </button>

                            <button type="button" id="deleteBtn" className="bg-none border-none p-1" onClick={() => deleteList(index)}>
                                <span className="material-symbols-rounded text-xl">
                                    delete
                                </span>
                            </button>

                        </div>
                    </section>
                ))
            }

        </>
    )
}