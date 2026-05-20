function ActivityItem(props) {

  return (

    <li>

      {props.activity}

      <button onClick={props.onDelete}>
        Hapus
      </button>

    </li>

  );

}

export default ActivityItem;