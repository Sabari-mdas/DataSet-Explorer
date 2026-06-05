import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [datasets, setDatasets] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "Tabular",
    rows: "" as number | "",
    features: "" as number | "",
    status: "Not Explored",
  });

  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchDatasets = () => {
    axios.get("http://127.0.0.1:8000/datasets")
      .then((response) => {
        setDatasets(response.data);
      });
  };

  useEffect(() => {
    fetchDatasets();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(
        `http://127.0.0.1:8000/datasets/${editingId}`,
        formData
      );

      setEditingId(null);
    } else {
      await axios.post(
        "http://127.0.0.1:8000/datasets",
        formData
      );
}

    fetchDatasets();

    setFormData({
      name: "",
      description: "",
      type: "Tabular",
      rows: 0,
      features: 0,
      status: "Not Explored",
    });
  };

  return (
    <div className="container">
    <h1 className="title">Dataset Explorer</h1>

    <p className="subtitle">
      Manage and track machine learning datasets
    </p>

      <form className="form-container" onSubmit={handleSubmit}>
    
    <div className="field-box">    
        <input
          placeholder="Dataset Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />
    </div>

      <div className="field-box">
        <select
          value={formData.status}
          onChange={(e) =>
            setFormData({
              ...formData,
              status: e.target.value,
            })
          } 
        >
          <option>Not Explored</option>
          <option>Exploring</option>
          <option>Ready for Training</option>
          <option>Trained</option>
        </select>
      </div>

        <div className="field-box">
          <input
            placeholder="Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
          />
        </div>

      <div className="field-box">
        <select
          value={formData.type}
          onChange={(e) =>
            setFormData({
              ...formData,
              type: e.target.value,
            })
          }
        >
          <option>Tabular</option>
          <option>Image</option>
          <option>Text</option>
          <option>Audio</option>
        </select>
      </div>

      <div className="field-box">
        <input
          type="number"
          placeholder="Rows"
          value={formData.rows}
          onChange={(e) =>
            setFormData({
              ...formData,
              rows: Number(e.target.value),
            })
          }
        />
      </div>

      <div className="field-box">
        <input
          type="number"
          placeholder="Features"
          value={formData.features}
          onChange={(e) =>
            setFormData({
              ...formData,
              features: Number(e.target.value),
            })
          }
        />
      </div>



        <button type="submit">
          {editingId ? "Update Dataset" : "Create Dataset"}
        </button>
      </form>

      <hr />

      {datasets.map((dataset) => (
        <div key={dataset.id} className="dataset-card">
          <h2 className="card-title">
            {dataset.name}
          </h2>

          <p className="card-description">
            {dataset.description}
          </p>
          <div className="card-row">
            <p><strong>Status:</strong> {dataset.status}</p>
            <p><strong>Type:</strong> {dataset.type}</p>
          </div>
          <div className="card-row">
            <p><strong>Rows:</strong> {dataset.rows}</p>
            <p><strong>Features:</strong> {dataset.features}</p>
          </div>

        <div className="card-buttons">
          <button
            onClick={async () => {
              await axios.delete(
                `http://127.0.0.1:8000/datasets/${dataset.id}`
              );

              fetchDatasets();
            }}
          >
            Delete
          </button>

          <button
            onClick={() => {
              setEditingId(dataset.id);

              setFormData({
                name: dataset.name,
                description: dataset.description,
                type: dataset.type,
                rows: dataset.rows,
                features: dataset.features,
                status: dataset.status,
              });
            }}
          >
            Edit
          </button>

          </div>
      </div>
      ))}
    </div>
  );
}

export default App;