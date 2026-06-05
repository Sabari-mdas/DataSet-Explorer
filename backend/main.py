import json
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Dataset(BaseModel):
    name: str
    description: str
    type: str
    rows: int
    features: int
    status: str

def save_datasets():
    with open("datasets.json", "w") as file:
        json.dump(datasets, file, indent=4)

try:
    with open("datasets.json", "r") as file:
        datasets = json.load(file)
except:
    datasets = []

@app.get("/")
def home():
    return {"message": "Dataset Explorer API"}

@app.get("/datasets")
def get_datasets():
    return datasets

@app.post("/datasets")
def create_dataset(dataset: Dataset):
    new_dataset = {
        "id": len(datasets) + 1,
        **dataset.model_dump()
    }

    datasets.append(new_dataset)

    save_datasets()

    return new_dataset

@app.put("/datasets/{dataset_id}")
def update_dataset(dataset_id: int, updated_dataset: Dataset):

    for dataset in datasets:

        if dataset["id"] == dataset_id:

            dataset["name"] = updated_dataset.name
            dataset["description"] = updated_dataset.description
            dataset["type"] = updated_dataset.type
            dataset["rows"] = updated_dataset.rows
            dataset["features"] = updated_dataset.features
            dataset["status"] = updated_dataset.status
            save_datasets()
            return dataset

    return {"error": "Dataset not found"}

@app.delete("/datasets/{dataset_id}")
def delete_dataset(dataset_id: int):

    for dataset in datasets:

        if dataset["id"] == dataset_id:
            datasets.remove(dataset)
            save_datasets()
            return {"message": "Dataset deleted successfully"}

    return {"error": "Dataset not found"}

@app.get("/datasets/{dataset_id}")
def get_dataset(dataset_id: int):

    for dataset in datasets:
        if dataset["id"] == dataset_id:
            return dataset

    return {"error": "Dataset not found"}