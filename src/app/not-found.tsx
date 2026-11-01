import { Bento, Button, Tile } from "@/components/ui";

export default function NotFound() {
  return (
    <Bento id="not-found" label="Page not found" className="grid-cols-1">
      <Tile className="flex flex-col items-start gap-[5px]">
        <h1 className="text-display">Page not found</h1>
        <p className="text-lede">We are sorry if you end up here in Ashtanga no man’s land.</p>
        <Button href="/">Back to the home page</Button>
      </Tile>
    </Bento>
  );
}
