import React from "react";
import ItemCard from "./ItemCard/ItemCard";
import { Item } from "../../models/Item";
import "./ItemList.css";
import { useNavigate } from "react-router-dom";


type Props = {
  items: Item[];
  onDelete: (item: Item) => void;
};

const ItemList: React.FC<Props> = ({ items, onDelete }) => {
    const navigate = useNavigate();

    const handleEdit = (item: Item) => {
        navigate("/update-item", { state: { editItem: item } });
    };

    return (
        <div className="container">
      {items.length === 0 ? (
        <p className="empty-message">Список пуст 😔</p>
      ) : (
        <div className="grid">
          {items.map((item, index) => (
            <ItemCard 
                key={index} 
                item={item} 
                onEdit={handleEdit}
                onDelete={onDelete} 
            />
          ))}
        </div>
      )}
    </div>
    );
}

export default ItemList;