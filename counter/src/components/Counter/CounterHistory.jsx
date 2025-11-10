import { useState } from 'react';

import { log } from '../../log.js';

function HistoryItem({ count }) {
  log('<HistoryItem /> rendered', 3);

  const [selected, setSelected] = useState(false);

  function handleClick() {
    setSelected((prevSelected) => !prevSelected);
  }

  return (
    <li onClick={handleClick} className={selected ? 'selected' : undefined}>
      {count}
    </li>
  );
}

export default function CounterHistory({ history }) {
  log('<CounterHistory /> rendered', 2);

  return (
    <ol>
      {history.map((count) => (
        //state does not only belong to component type, but also position where this component is used
        //For sibling componets of the same type, and the number and position of those components may change
        //Key is taken into account while mapping a complete component to its state
        //use a key value that is specifically connected to a specific value
        //key allows you to uniquely identify a component instance if theres a dynamic list of similiar components 
        <HistoryItem key={count.id} count={count.value} />
      ))}
    </ol>
  );
}
