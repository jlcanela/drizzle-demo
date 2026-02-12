mutation
```
mutation CreateUser($values: [UsersInsertInput!]!) {
  insertIntoUsers(values: $values) {

      id
      name
    }
  
}
```

variables:
```
{
  "values": [
    {
      "name": "Alice"
    }
  ]
}
```

query:
```
query ExampleQuery {
  users {
    id
    name
  }
}
```
