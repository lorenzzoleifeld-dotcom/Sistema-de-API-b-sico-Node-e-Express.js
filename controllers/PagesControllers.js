function personagens (req, res) {
    res.json([
        {nome: "Goku", anime: "DB"},
        {nome: "Vegeta", anime: "DB"},
        {nome: "Luffy", anime: "OP"},
        {nome: "Gojo", anime: "JK"},
        {nome: "Sukuna", anime: "JK"},
        {nome: "Shanks", anime: "OP"}
    ])
}

module.exports = { personagens }