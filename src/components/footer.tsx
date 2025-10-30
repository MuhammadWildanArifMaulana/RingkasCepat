import { Logo } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-between sm:flex-row">
          <div className="flex items-center space-x-2">
            <Logo />
          </div>
          <p className="mt-4 text-sm text-muted-foreground sm:mt-0">
            &copy; {new Date().getFullYear()} RingkasCepat. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
