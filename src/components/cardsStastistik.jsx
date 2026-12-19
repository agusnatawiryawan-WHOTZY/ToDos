import { useContext } from "react";
import { ProvideData, TodoContext } from "../dataProviderContext";
import CardStastistik from "./cardStastistik";

export default function CardsStastistik() {
    const { array, setArray } = useContext(TodoContext);

    const arrToDosFinish = array.filter((prevArr) => prevArr.isComplete == true ? [{ ...array, prevArr }] : false)

    const arrToDosNotFinish = array.filter((prevArr) => prevArr.isComplete == false ? [{ ...array, prevArr }] : false)

    const datas = [
        {
            'judul': "Total Tasks",
            'deskripsi': "Scheduled today",
            'total': array.length,
            'icon': "description"
        },
        {
            'judul': "Active Tasks",
            'deskripsi': "In progress",
            'total': arrToDosNotFinish.length,
            'icon': "timer"
        },
        {
            'judul': "Completed Tasks",
            'deskripsi': "Finished",
            'total': arrToDosFinish.length,
            'icon': "check_circle"
        }
    ]


    return (
        <div className="flex min-sm:flex-nowrap w-full flex-wrap items-center gap-3.5 justify-center">
            {
                datas.map((data, index) => (
                    <CardStastistik judul={data.judul} icon={data.icon} total={data.total} deskripsi={data.deskripsi} idItem={index} key={index} />
                ))
            }
        </div>

    )

}

