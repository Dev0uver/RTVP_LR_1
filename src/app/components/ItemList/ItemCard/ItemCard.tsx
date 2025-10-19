import React, { useState } from "react";
import "./ItemCard.css";
import { Item } from "../../../models/Item";

type Props = {
  item: Item;
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
};

const ItemCard: React.FC<Props> = ({ item, onEdit, onDelete }) => {
    const [showConfirm, setShowConfirm] = useState(false);
    return (
        <div className="card">
            <img src={item.imageUrl} alt={item.name} className="card-img"/>
            <h2 className="card-title">{item.name}</h2>
            <p className="card-category"><strong>Категория:</strong> {item.category}</p>
            <p className="card-price"><strong>Цена:</strong> {item.price} ₽</p>
            <p className="card-quantity"><strong>Количество:</strong> {item.quantity} шт</p>
            <p className="card-sku"><strong>Артикул:</strong> {item.sku}</p>
            <p className="card-available"><strong>Наличие:</strong> {item.available ? item.quantity > 10 ? "✅ В наличии" : "⚠️ Заканчивается" : "❌ Закончился"}</p>
            <p className="card-date"><strong>Добавлено:</strong> {item.createdAt}</p>
            <p className="card-email"><strong>Email поставщика:</strong> {item.email}</p>
            <p className="card-description">{item.description}</p>

            <div className="card-buttons">
                <button className="btn-edit" onClick={() => onEdit(item)}>✏️ Изменить</button>
                <button className="btn-delete" onClick={() => setShowConfirm(true)}>🗑 Удалить</button>
            </div>
            {showConfirm && (
                <div className="modal-overlay">
                <div className="modal">
                    <p>Удалить «{item.name}»?</p>
                    <div className="modal-buttons">
                    <button
                        className="btn-confirm"
                        onClick={() => {
                            onDelete(item);
                            setShowConfirm(false);
                        }}
                    >
                        Да
                    </button>
                    <button className="btn-cancel" onClick={() => setShowConfirm(false)}>
                        Отмена
                    </button>
                    </div>
                </div>
                </div>
            )}
        </div>
    );
}

export default ItemCard;