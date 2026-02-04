import { useEffect, useState } from "react";
import { Movie } from "../types/movies";
import toast from "react-hot-toast";
import axios from "axios";
import { Link } from "react-router-dom";

function ListPage() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const getAll = async () => {
      try {
        const { data } = await axios.get<Movie[]>(
          "http://localhost:3000/movies",
        );
        setMovies(data);
      } catch (error) {
        toast.error("Lỗi");
      }
    };
    getAll();
  }, []);
  const handleDelete = async (id: Number) => {
    try {
      if (confirm("Ban co xoa khong")) {
        await axios.delete(`http://localhost:3000/movies/${id}`);
        setMovies(movies.filter((movie) => movie.id !== id));
        toast.success("Xoa thanh cong");
      }
    } catch (error) {
      toast.error("loi");
    }
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">ID</th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                title
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                poster
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                duration
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                category
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Hành động
              </th>
            </tr>
          </thead>

          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border border-gray-300">{movie.id}</td>
                <td className="px-4 py-2 border border-gray-300">
                  {movie.title}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    width={100}
                    className="rounded"
                  />
                </td>

                <td className="px-4 py-2 border border-gray-300">
                  {movie.duration}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  {movie.category}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <Link to={`/edit/${movie.id}`}>
                    <button>Sửa</button>
                  </Link>
                  <button
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    onClick={() => handleDelete(movie.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListPage;
