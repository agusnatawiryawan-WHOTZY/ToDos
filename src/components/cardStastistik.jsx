export default function CardStastistik({ judul, icon, total, deskripsi, idItem }) {
    let colorIcon = ''
    let bgIcon = ''
    switch (idItem) {
        case 0:
            colorIcon = 'text-primary'
            bgIcon = 'bg-primary-subtle'
            break;
        case 1:
            colorIcon = 'text-warning'
            bgIcon = 'bg-warning/10'
            break;
        default:
            colorIcon = 'text-success'
            bgIcon = 'bg-success/10'
            break;
    }

    return (
        <div id="card" className="flex flex-col w-full min-sm:max-w-64 gap-3 bg-white border border-muted rounded-[15px] p-4">
            <div className="flexContainer flex justify-between gap-3.5 items-center">
                <h4 className="text-muted text-base">
                    {judul}
                </h4>
                <span className={` containerIkon p-3 flex justify-center items-center ${bgIcon} rounded-4xl `}>
                    <span className={`material-symbols-rounded text-lg ${colorIcon} `}>
                        {icon}
                    </span>
                </span>

            </div>

            <div className="flexContainer flex items-center justify-between">
                <h3 className={`text-2xl font-bold`}>
                    {total}
                </h3>
                <p className={`text-xs ${colorIcon}`}>
                    {deskripsi}
                </p>
            </div>

        </div>
    )
}