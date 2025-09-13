import { useState } from "react";
import styles from '../styles/List.module.css';
import React from 'react'

const List = () => {
const [people, setPeople] = useState([

    { id: 1, name: 'Иван', age: 20 },
    { id: 2, name: 'Мария', age: 22 },
    { id: 3, name: 'Алексей', age: 21 },
    { id: 4, name: 'Марина', age: 19 },
    { id: 5, name: 'Даша', age: 23 },
    { id: 6, name: 'Глеб', age: 24 },
    { id: 7, name: 'Дима', age: 18 },
    { id: 8, name: 'Гриша', age: 20 },
    { id: 9, name: 'Серафим', age: 21 }
  ]);

  const handleRemove = (id) => {
    setPeople(prevPeople => prevPeople.filter(person => person.id !== id));
  };

  return (
    <div className={styles.listContainer}>
        <h2>Список приглашённых</h2>
        <ul className={styles.personList}>
            {people.map(person => (
                <li key = {person.id}>
                    <div className={styles.personItem}>
                    <div> <strong>{person.name}</strong> — {person.age} лет
                    </div>
                    <button className={styles.listBtn} onClick={() => handleRemove(person.id)}>
              X
            </button>
            </div>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default List