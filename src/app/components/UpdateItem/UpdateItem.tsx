import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Item } from "../../models/Item";
import "./UpdateItem.css";
import { useLocation, useNavigate } from "react-router-dom";

type Props = {
  onAddItem: (item: Item) => void;
};

const UpdateItem: React.FC<Props> = ({ onAddItem }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const editItem = location.state?.editItem as Item | undefined;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Item>({
    mode: "onBlur",
    defaultValues: {
      name: "",
      description: "",
      category: "",
      price: 0,
      quantity: 0,
      imageUrl: "",
      email: "",
      sku: "",
      createdAt: new Date().toISOString().slice(0, 10),
      available: false,
    },
  });

  useEffect(() => {
    if (editItem) {
      reset(editItem);
    }
  }, [editItem, reset]);

  const onSubmit = (data: Item) => {
    data.available = data.quantity > 0;
    onAddItem(data);
    navigate("/");
  };

  return (
    <div className="container">
      <h2 className="form-title">
        {editItem ? "Редактировать предмет" : "Добавить новый предмет"}
      </h2>

      <form className="item-form" onSubmit={handleSubmit(onSubmit)}>
        <label className="form-label">Название предмета</label>
        <input
          {...register("name", {
            required: "Название обязательно",
            minLength: { value: 3, message: "Минимум 3 символа" },
            maxLength: { value: 50, message: "Максимум 50 символов" },
          })}
          className="form-input"
          placeholder="Минимум 3 символа"
        />
        {errors.name && <p className="error">{errors.name.message}</p>}

        <label className="form-label">Описание</label>
        <textarea
          {...register("description", {
            required: "Описание обязательно",
            minLength: { value: 10, message: "Минимум 10 символов" },
            maxLength: { value: 300, message: "Максимум 300 символов" },
          })}
          className="form-textarea"
          placeholder="Минимум 10 символов"
        />
        {errors.description && <p className="error">{errors.description.message}</p>}

        <label className="form-label">Категория</label>
        <select
          {...register("category", { required: "Выберите категорию" })}
          className="form-input"
        >
          <option value="">Выберите категорию</option>
          <option value="Электроника">Электроника</option>
          <option value="Книги">Книги</option>
          <option value="Одежда">Одежда</option>
          <option value="Товары для дома">Товары для дома</option>
        </select>
        {errors.category && <p className="error">{errors.category.message}</p>}

        <label className="form-label">Цена (₽)</label>
        <input
          type="number"
          step="0.01"
          {...register("price", {
            required: "Укажите цену",
            min: { value: 1, message: "Минимум 1₽" },
            max: { value: 1000000, message: "Не более 1 000 000₽" },
          })}
          className="form-input"
          placeholder="От 1 до 1 000 000"
        />
        {errors.price && <p className="error">{errors.price.message}</p>}

        <label className="form-label">Количество</label>
        <input
          type="number"
          {...register("quantity", {
            required: "Укажите количество",
            min: { value: 0, message: "Не меньше 0" },
            max: { value: 9999, message: "Не больше 9999" },
          })}
          className="form-input"
          placeholder="0–9999"
        />
        {errors.quantity && <p className="error">{errors.quantity.message}</p>}

        <label className="form-label">Ссылка на изображение</label>
        <input
          type="url"
          {...register("imageUrl", {
            required: "Введите URL изображения",
            pattern: {
              value: /^https?:\/\/.+/,
              message: "Введите корректную ссылку",
            },
          })}
          className="form-input"
          placeholder="https://example.com/image.jpg"
        />
        {errors.imageUrl && <p className="error">{errors.imageUrl.message}</p>}

        <label className="form-label">Email поставщика</label>
        <input
          type="email"
          {...register("email", {
            required: "Email обязателен",
            pattern: {
              value: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,
              message: "Некорректный email",
            },
          })}
          className="form-input"
          placeholder="example@domain.com"
        />
        {errors.email && <p className="error">{errors.email.message}</p>}

        {!editItem && (
          <>
            <label className="form-label">Артикул (буквы и цифры, 5–10 символов)</label>
            <input
              {...register("sku", {
                required: "Артикул обязателен",
                pattern: {
                  value: /^[A-Za-z0-9]{5,10}$/,
                  message: "Только буквы и цифры (5–10 символов)",
                },
              })}
              className="form-input"
              placeholder="Например: A123B"
            />
            {errors.sku && <p className="error">{errors.sku.message}</p>}
          </>
        )}

        <button type="submit" className="btn">
          Сохранить
        </button>
      </form>
    </div>
  );
};

export default UpdateItem;