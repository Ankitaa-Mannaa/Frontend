import HeaderNew from "../components/salespage/Newheader";
import SidebarNew from "../components/salespage/Newsidebar";

const SalesLayoutNew = ({ children }) => {
  return (
    <div className="w-full overflow-x-hidden flex flex-col">
      <HeaderNew />
      <div className="flex flex-1 bg-transparent">
       <div className="w-auto bg-light flex-shrink-0">
          <SidebarNew />
        </div>
        <main className="flex-1 p-1 bg-light overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default SalesLayoutNew;
