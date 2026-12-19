export default function Navbar() {
  return (
    <>
        <nav className=" fixed bg-background left-0 right-0 top-0 w-full border-b border-muted flex items-center justify-between px-4 py-3">
          <div className="containerLogo bg-primary flex justify-between items-center p-3 rounded-[10px]">
            <span className="material-symbols-rounded text-background text-3xl">
              assignment
            </span>
          </div>
          <ul className="flex items-center gap-4 justify-center">
            <li>
              <button type="button" className="text-md font-medium text-text-primary">MyTask</button>
            </li>
            <li>
              <button type="button" className="text-md font-medium text-text-primary">Progress</button>
            </li>
          </ul>
        </nav>

    </>

  );
}

