import SidebarNavigator from "./components/navigation/SidebarNavigator";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-white">
      <div className="w-2/3 h-screen bg-black"></div>
      <SidebarNavigator />
    </div>
  );
}
