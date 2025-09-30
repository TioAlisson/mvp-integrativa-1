import Nav from "./Nav";

export default function Header() {
  return (
    <header id="home">
      <div className="fixed left-0 right-0 top-0 text-black backdrop-blur-xl bg-gradient-nav z-50">
        <Nav />
      </div>
    </header>
  );
}