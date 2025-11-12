interface Users  {
    id: number
    name: string
}
const users: Users[] = [
    { id: 1, name: "Nishant" },
    { id: 2, name: "Rahul" }
];

const ans = users.find(user=> user.id === 2)
console.log(ans)
