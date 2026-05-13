import { useState, useEffect } from "react";

function App() {
  const [info, setInfo] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState("");

  const getData = () => {
    fetch("http://localhost:4001/get_all_products")
      .then((res) => res.json())
      .then((data) => setInfo(data));
  };

  useEffect(() => {
    getData();
  }, []);
  //add and update
  const addProduct = (e) => {
    e.preventDefault();
    if (editId) {
      fetch("http://localhost:4001/update_product/" + editId, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          price,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          alert(data.message);
          getData();
          setTitle("");
          setDescription("");
          setPrice("");
        });
    } else {
      fetch("http://localhost:4001/add_product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          price,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          alert(data.message);
          getData();
          setTitle("");
          setDescription("");
          setPrice("");
        });
    }
  };

  //Delete
  const deleteProduct = (id) => {
    fetch("http://localhost:4001/delete_product/" + id, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        getData();
        setTitle("");
        setDescription("");
        setPrice("");
      });
  };

  //edit
  const editProduct = (element) => {
    setTitle(element.title);
    setDescription(element.description);
    setPrice(element.price);
    setEditId(element.id);
  };

  return (
    <div className="container">
      <h1 className="mt-3 mb-3">Add product</h1>
      <form onSubmit={addProduct}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          className="form-control mb-3"
          placeholder="description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          className="form-control mb-3"
          placeholder="price..."
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          {editId ? "Update Product" : "Add Product"}
        </button>
      </form>
      <h1 className="mt-5">Products list</h1>
      <ul>
        {info.length > 0 ? (
          info.map((item) => (
            <li
              key={item.id}
              className="d-flex align-items-center justify-content-between mb-3 bg-secondary-subtle p-3 rounded-1"
            >
              <div className="d-flex align-items-center gap-3">
                <h4>
                  Title:{" "}
                  {item.title ? item.title.slice(0, 20) + "..." : undefined}
                </h4>
                <p>
                  Desc:{" "}
                  {item.description
                    ? item.description.slice(0, 50) + "..."
                    : undefined}
                </p>
                <p>Price: {item.price}</p>
              </div>
              <div className="">
                <button
                  className="btn btn-warning"
                  onClick={() => editProduct(item)}
                >
                  edit
                </button>
                <button
                  className="btn btn-danger ms-3"
                  onClick={() => deleteProduct(item.id)}
                >
                  delete
                </button>
              </div>
            </li>
          ))
        ) : (
          <>
            <div className="card" aria-hidden="true">
              <div class="card-body">
                <h5 class="card-title placeholder-glow">
                  <span class="placeholder col-6"></span>
                </h5>
                <p class="card-text placeholder-glow">
                  <span class="placeholder col-7"></span>
                  <span class="placeholder col-4"></span>
                  <span class="placeholder col-4"></span>
                  <span class="placeholder col-6"></span>
                  <span class="placeholder col-8"></span>
                </p>
                <a
                  class="btn btn-primary disabled placeholder col-6"
                  aria-disabled="true"
                ></a>
              </div>
            </div>
          </>
        )}
      </ul>
    </div>
  );
}

export default App;
