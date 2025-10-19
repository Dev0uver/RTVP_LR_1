/* eslint-disable @typescript-eslint/no-unused-vars */
import { component$, $, useStylesScoped$, useTask$ } from '@builder.io/qwik';
import { useNavigate, routeLoader$ } from '@builder.io/qwik-city';
import { InitialValues, useForm, valiForm$ } from '@modular-forms/qwik';
import * as v from 'valibot';
import type { Item } from '~/models/Item';
import styles from '../../components/UpdateItem/UpdateItem.css?inline';

const itemSchema = v.object({
  name: v.pipe(v.string(), v.nonEmpty('Название обязательно'), v.minLength(3, 'Минимум 3 символа'), v.maxLength(50, 'Максимум 50 символов')),
  description: v.pipe(v.string(), v.nonEmpty('Описание обязательно'), v.minLength(10, 'Минимум 10 символов'), v.maxLength(300, 'Максимум 300 символов')),
  category: v.pipe(v.string(), v.nonEmpty('Выберите категорию')),
  price: v.pipe(v.number(), v.minValue(1, 'Минимум 1₽'), v.maxValue(1000000, 'Не более 1 000 000₽')),
  quantity: v.pipe(v.number(), v.minValue(0, 'Не меньше 0'), v.maxValue(9999, 'Не больше 9999')),
  imageUrl: v.pipe(v.string(), v.nonEmpty('Введите URL изображения'), v.url('Введите корректную ссылку')),
  email: v.pipe(v.string(), v.nonEmpty('Email обязателен'), v.email('Некорректный email')),
  sku: v.pipe(v.string(), v.nonEmpty('Артикул обязателен'), v.regex(/^[A-Za-z0-9]{5,10}$/, 'Только буквы и цифры (5–10 символов)')),
});

type ItemForm = v.InferInput<typeof itemSchema>;

export const useFormLoader = routeLoader$<InitialValues<ItemForm>>(({ url }) => {
  const editItemStr = url.searchParams.get('editItem');
  if (editItemStr) {
    try {
      const parsedItem = JSON.parse(editItemStr);
      return {
        ...parsedItem,
        price: typeof parsedItem.price === 'string' ? parseFloat(parsedItem.price) : parsedItem.price,
        quantity: typeof parsedItem.quantity === 'string' ? parseInt(parsedItem.quantity, 10) : parsedItem.quantity,
      };
    } catch {
      console.warn('Invalid editItem');
    }
  }
  return {
    name: '',
    description: '',
    category: '',
    price: 0,
    quantity: 0,
    imageUrl: '',
    email: '',
    sku: '',
    createdAt: new Date().toISOString().slice(0, 10),
    available: false,
  };
});

export default component$(() => {
  useStylesScoped$(styles);

  const navigate = useNavigate();
  const loader = useFormLoader();
  const isEditing = !!loader.value.sku;

  const [, { Form, Field }] = useForm<ItemForm>({
    loader,
    validate: valiForm$(itemSchema),
  });

  const handleSubmit = $((values: ItemForm) => {
    console.log('Form submitted!', values);
    
    const saved = localStorage.getItem('items');
    const items: Item[] = saved ? JSON.parse(saved) : [];
    const index = items.findIndex((i) => i.sku === values.sku);
    
    const itemToSave: Item = {
      ...values,
      price: Number(values.price),
      quantity: Number(values.quantity),
      createdAt: new Date().toISOString().slice(0, 10),
      available: values.quantity > 0
    };

    if (index !== -1 && items[index].createdAt) {
      itemToSave.createdAt = items[index].createdAt;
    }

    if (index !== -1) {
      items[index] = itemToSave;
    } else {
      items.push(itemToSave);
    }
    
    localStorage.setItem('items', JSON.stringify(items));
    navigate("/");
  });

  return (
    <div class="container">
      <h2 class="form-title">{loader.value.sku ? 'Редактировать предмет' : 'Добавить новый предмет'}</h2>

      <Form onSubmit$={handleSubmit} class="item-form">
        <Field name="name">
          {(field, props) => (
            <div class="form-field">
              <label class="form-label">Название предмета</label>
              <input {...props} type="text" value={field.value} class="form-input" placeholder="Минимум 3 символа" />
              {field.error && <p class="error">{field.error}</p>}
            </div>
          )}
        </Field>

        <Field name="description">
          {(field, props) => (
            <div class="form-field">
              <label class="form-label">Описание</label>
              <textarea {...props} value={field.value} class="form-textarea" placeholder="Минимум 10 символов" />
              {field.error && <p class="error">{field.error}</p>}
            </div>
          )}
        </Field>

        <Field name="category">
          {(field, props) => (
            <div class="form-field">
              <label class="form-label">Категория</label>
              <select {...props} value={field.value} class="form-input">
                <option value="">Выберите категорию</option>
                <option value="Электроника">Электроника</option>
                <option value="Книги">Книги</option>
                <option value="Одежда">Одежда</option>
                <option value="Товары для дома">Товары для дома</option>
              </select>
              {field.error && <p class="error">{field.error}</p>}
            </div>
          )}
        </Field>

        <Field name="price" type="number">
          {(field, props) => (
            <div class="form-field">
              <label class="form-label">Цена (₽)</label>
              <input {...props} type="number" step="0.01" value={field.value} class="form-input" placeholder="От 1 до 1 000 000" />
              {field.error && <p class="error">{field.error}</p>}
            </div>
          )}
        </Field>

        <Field name="quantity" type="number">
          {(field, props) => (
            <div class="form-field">
              <label class="form-label">Количество</label>
              <input {...props} type="number" value={field.value} class="form-input" placeholder="0–9999" />
              {field.error && <p class="error">{field.error}</p>}
            </div>
          )}
        </Field>

        <Field name="imageUrl">
          {(field, props) => (
            <div class="form-field">
              <label class="form-label">Ссылка на изображение</label>
              <input {...props} type="url" value={field.value} class="form-input" placeholder="https://example.com/image.jpg" />
              {field.error && <p class="error">{field.error}</p>}
            </div>
          )}
        </Field>

        <Field name="email">
          {(field, props) => (
            <div class="form-field">
              <label class="form-label">Email поставщика</label>
              <input {...props} type="email" value={field.value} class="form-input" placeholder="example@domain.com" />
              {field.error && <p class="error">{field.error}</p>}
            </div>
          )}
        </Field>
        <Field name="sku">
        {(field, props) => (
          <div class="form-field">
            {isEditing ? (
              <>
                <input {...props} type="hidden" value={field.value} />
              </>
            ) : (
              <>
                <label class="form-label">Артикул (буквы и цифры, 5–10 символов)</label>
                <input 
                  {...props} 
                  type="text" 
                  value={field.value} 
                  class="form-input" 
                  placeholder="Например: A123B" 
                />
                {field.error && <p class="error">{field.error}</p>}
              </>
            )}
          </div>
        )}
      </Field>

        <button type="submit" class="btn">Сохранить</button>
      </Form>
    </div>
  );
});