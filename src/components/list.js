import { useState } from "react";

const EMPTY_ITEMS = [];

export const defaultSearch = (listActual, searchValue) => {
  let newList = [...listActual];
  if (searchValue.trim() === "") {
    return newList;
  }
  return newList.filter((itemList) => {
    const valuesItem = Object.values(itemList).map((value) => String(value));
    return Boolean(
      valuesItem.find((value) =>
        value.toUpperCase().includes(searchValue.toUpperCase())
      )
    );
  });
};

export const Item = ({ children, onEdit, onDelete, createItemColor, item }) => {
  const colors =
    createItemColor && createItemColor(item)
      ? createItemColor(item)
      : {
          normal: "bg-green-500",
          hover: "hover:bg-green-600",
          active: onEdit && "active:bg-green-700 cursor-pointer",
        };
  return (
    <div className="flex items-center align-center w-full my-2">
      <div
        onClick={() => onEdit && onEdit(item)}
        className={`${colors.active} ${colors.normal} ${colors.hover} w-full flex justify-between p-3 font-bold rounded-md text-white`}
      >
        {children}
        {onEdit && (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              strokeWidth="2"
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            ></path>
          </svg>
        )}
      </div>
      {onDelete && (
        <div
          onClick={() => onDelete && onDelete(item)}
          className="h-12 w-12 p-3 rounded-xl ml-2 text-red-600 hover:bg-zinc-200 active:bg-zinc-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

const ItemBuilderWrapper = ({
  itemBuilded,
  onEdit,
  onDelete,
  createItemColor,
  item,
}) => {
  return (
    <Item
      onEdit={onEdit}
      onDelete={onDelete}
      createItemColor={createItemColor}
      item={item}
    >
      {itemBuilded}
    </Item>
  );
};

export function List({
  search = { placeholder: "Pesquisar", button: "Pesquisar" },
  items = EMPTY_ITEMS,
  itemBuilder,
  createItemColor,
  onEdit,
  onDelete,
  onSearch,
}) {
  const [searchValue, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const list =
    onSearch && appliedSearch.trim() !== ""
      ? onSearch(items, appliedSearch)
      : items;

  return (
    <>
      {onSearch && (
        <div className="flex position-fixed w-full">
          <input
            type="text"
            onChange={(e) => setSearch(e.target.value)}
            placeholder={search.placeholder}
            className="w-full p-3 text-sm border rounded-md my-4 focus:outline-none focus:ring-1 focus:ring-green-600"
          />
          <button
            onClick={() => setAppliedSearch(searchValue)}
            className="bg-green-500 my-4 hover:bg-green-600 active:bg-green-700 px-4 rounded-md ml-2 text-sm text-white"
          >
            {search.button}
          </button>
        </div>
      )}
      <div className="overflow-auto w-full h-full">
        {list.length > 0 && items.length > 0 ? (
          list.map((item, index) => {
            return (
              <ItemBuilderWrapper
                key={item?.id ?? index}
                itemBuilded={itemBuilder(item)}
                onEdit={onEdit}
                onDelete={onDelete}
                createItemColor={createItemColor}
                item={item}
              />
            );
          })
        ) : (
          <div className="text-center">Na travee!!... Nada encontrado</div>
        )}
      </div>
    </>
  );
}
