import toast from "react-hot-toast";
import css from "./SearchBar.module.css";

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleAction = (formData: FormData) => {
    const query = formData.get("query") as string;
    if (!query.trim()) {
      toast.error("Please enter your search query.");
      return;
    }
    onSubmit(query.trim());
  };

  return (
    <header className={css.header}>
      <div className={css.container}>
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          className={css.link}
        >
          Powered by TMDB
        </a>
        <form action={handleAction} className={css.form}>
          <input
            type="text"
            name="query"
            placeholder="Search movies..."
            className={css.input}
            autoComplete="off"
          />
          <button type="submit" className={css.button}>
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
