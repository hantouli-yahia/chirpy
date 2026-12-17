import type { FormEvent } from "react";

export function Form() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const content = String(data.get("content") ?? "");
    console.log(content);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="uncontrolled-content" className="sr-only">
        Contenu
      </label>
      <input id="uncontrolled-content" name="content" />
      <button type="submit">OK</button>
    </form>
  );
}
