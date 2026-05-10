import Button from "./Button";

export default function Header(){
  return <header className="flex items-center justify-between">
    <div className="flex flex-col gap-1">
      <h1 className="text-3xl font-bold">Habit Tracker</h1>
      <span className="text-zinc-400 text-sm">1 / 1 done today</span>
    </div>
    <div className="flex flex-col gap-1">
      <span className="text-zinc-400 text-sm items-end">Apr 6 - Apr 12</span>
      <div className="flex items-center gap-3">
         {/* due to similar buttons on the app, better to create a separate component for the button and reuse it here */}
        {/* <Button text="Prev"/>
        <Button text="Next"/> */}
        {/* we want to pass name inbetween the button component, so we can use children  props by react */}
        <Button>Prev</Button>
        <Button>Next</Button>
      </div>
    </div>
  </header>
}