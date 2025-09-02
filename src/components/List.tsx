interface ListProps<T> {
  items: [];
  renderItem: (item: T) => React.ReactNode;
}

// const List: React.FunctionComponent<ListProps> = (items,children) => {
//   return <div>//</div>;
// };

function List<T>(props: ListProps<T>) {
  return <div>{props.items.map(props.renderItem)}</div>;
}

export default List;
