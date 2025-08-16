import React from 'react';
import { MenuItem } from '../types';
import { Clock, AlertTriangle } from 'lucide-react';

interface MenuGridProps {
  items: MenuItem[];
  onItemSelect: (item: MenuItem) => void;
  selectedCategory: string;
}

export const MenuGrid: React.FC<MenuGridProps> = ({ items, onItemSelect, selectedCategory }) => {
  const filteredItems = selectedCategory === 'All' 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {filteredItems.map(item => (
        <div
          key={item.id}
          onClick={() => item.available && onItemSelect(item)}
          className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 ${
            item.available 
              ? 'hover:shadow-md hover:scale-[1.02] cursor-pointer' 
              : 'opacity-60 cursor-not-allowed'
          }`}
        >
          <div className="relative">
            <img 
              src={item.image} 
              alt={item.name}
              className="w-full h-32 object-cover"
            />
            {!item.available && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="text-white text-center">
                  <AlertTriangle className="w-6 h-6 mx-auto mb-1" />
                  <span className="text-sm font-medium">Out of Stock</span>
                </div>
              </div>
            )}
            <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-xs font-medium text-gray-700 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {item.preparationTime}m
            </div>
          </div>
          
          <div className="p-3">
            <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
              {item.name}
            </h3>
            <p className="text-xs text-gray-600 mb-2 line-clamp-2">
              {item.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="font-bold text-blue-600">
                ₱{item.price.toFixed(2)}
              </span>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {item.category}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};