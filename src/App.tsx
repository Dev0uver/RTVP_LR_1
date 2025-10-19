import './App.css';
import AppHeader from './app/components/AppHeader/AppHeader';
import AppFooter from './app/components/AppFooter/AppFooter';
import ItemList from './app/components/ItemList/ItemList';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UpdateItem from './app/components/UpdateItem/UpdateItem';
import { Item } from './app/models/Item';
import { useEffect, useState } from 'react';

function App() {
  const [items, setItems] = useState<Item[]>(() => {
    const saved = localStorage.getItem("items");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const saveItem = (item: Item) => {
    setItems(prevItems => {
      const existingIndex = prevItems.findIndex(i => i.sku === item.sku);
      if (existingIndex !== -1) {
        const updated = [...prevItems];
        updated[existingIndex] = item;
        return updated;
      }
      return [...prevItems, item];
    });
  };

  const deleteItem = (item: Item) => {
    setItems(prev => prev.filter(i => i.sku !== item.sku));
  };

  return (
    <BrowserRouter>
      <div className='App'>
        <AppHeader/>
        <div className='content'> 
          <Routes>
            <Route path="/" element={<ItemList items={items} onDelete={deleteItem}/>}/>
            <Route path="/update-item" element={<UpdateItem onAddItem={saveItem}/>}/>
          </Routes>
        </div>
        <AppFooter/>
      </div>
    </BrowserRouter>
  );
}

export default App;
