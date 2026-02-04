import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { Movie } from "../types/movies";

function EditPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [title, setTitle] = useState<string>("");
  const [poster, setPoster] = useState<string>("");
  const [duration, setDuration] = useState<number>(0);
  const [category, setCategory] = useState<string>("");

  useEffect(() => {
    if (!id) return;

    const getMovie = async () => {
      try {
        const { data } = await axios.get<Movie>(
          `http://localhost:3000/movies/${id}`,
        );
        setTitle(data.title);
        setPoster(data.poster);
        setDuration(data.duration);
        setCategory(data.category);
      } catch (error) {
        toast.error("Loi");
      }
    };
    getMovie();
  }, [id]);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();
    if (!id) return;
    const updateMovie: Omit<Movie, "id"> = {
      title,
      poster,
      duration,
      category,
    };
    try {
      await axios.put<Movie>(`http://localhost:3000/movies/${id}`, updateMovie);

      toast.success("Cap nhat thanh cong");
      navigate("/list");
    } catch (error) {
      toast.error("loi");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Thêm mới</h1>

      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Text input */}
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            id="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            poster
          </label>
          <input
            value={poster}
            onChange={(e) => setPoster(e.target.value)}
            type="text"
            id="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">duration</label>
          <input
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            type="number"
            min={1}
            placeholder="120"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            category
          </label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            type="text"
            id="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default EditPage;
