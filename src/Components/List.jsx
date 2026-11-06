import "./css/list.css"

const List = () => {
    // const items = [
    //     { id: 1, name: 'Item 1' },
    //     { id: 2, name: 'Item 2' },
    //     { id: 3, name: 'Item 3' },
    //     { id: 4, name: 'Item 4' },
    //     { id: 5, name: 'Item 5' }
    // ];

    const tech = [
        {id:1, name: 'React', image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg'},
        {id:2, name: 'Angular', image: 'https://angular.io/assets/images/logos/angular/angular.svg'},
        {id:3, name: 'Vue', image: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Vue.js_Logo_2.svg'},
        {id:4, name: 'Svelte', image: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Svelte_Logo.svg'},
    ]

    return (
        <div>
            <h1>List Component</h1>
            <ul>
                {tech.map(item => (
                    <li key={item.id}>
                        <img width="100" height="100" src={item.image} alt={item.name} />
                        <span>{item.name}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default List