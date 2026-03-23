// first create the grid
// assign dataset 
// append to container 
// add states clean and infected
// infection spreads every tick
// game loop set setInterval

const container = document.getElementById('grid')

const gridRows = 10
const gridColumns = 10
const grid = []

function renderGrid() {
    for (let i=0; i<gridRows; i++){
        grid[i] = []
        for(let j=0; j<gridColumns; j++){
            const div = document.createElement("div")
            div.classList.add('node')
            div.dataset.row = i
            div.dataset.col = j
            const node = {
                row: i,
                col: j,
                state: "clean",
                element: div,
            }
            div.addEventListener("click", () => {
                if (node.state === "infected") {
                    node.state = "clean"
                    node.element.classList.remove("infected")
                }})

            container.appendChild(div)
            grid[i][j] = node
        }
    }
}

function checkInfected(){
    const infected = []
    for (let i=0; i<gridRows; i++){
        for(let j=0; j<gridColumns; j++){
            if (grid[i][j].state == "infected"){
                infected.push(grid[i][j])
            }
        }
    }return infected
}

function infection(){
    //if no nodes are infected then pick a random one and infect it, if one is infected then infect a neighbour, if multiple are then pick one of the infected and infect a neighbour
    const infectedNodes = checkInfected()
    if (infectedNodes.length === 0){
        //pick random
        const randomRow = Math.floor(Math.random() * 10)
        const randomCol = Math.floor(Math.random() * 10)
        grid[randomRow][randomCol].state = "infected"
        grid[randomRow][randomCol].element.classList.add('infected')
        //console.log(grid[randomRow][randomCol])
    } else {
        //pick random of infected node and infect a neighbour
        const randomIndex = Math.floor(Math.random() * infectedNodes.length)
        const node = infectedNodes[randomIndex]

        const neighbours = []

        if (node.row>0) neighbours.push(grid[node.row - 1][node.col])
        if (node.row<gridRows - 1) neighbours.push(grid[node.row + 1][node.col])
        if (node.col>0) neighbours.push(grid[node.row][node.col - 1])
        if (node.col<gridColumns - 1) neighbours.push(grid[node.row][node.col + 1])

        if (neighbours.length > 0){
            const neighbourIndex = Math.floor(Math.random() * neighbours.length)
            const target = neighbours[neighbourIndex]
            //console.log(target)
            if (target.state != "infected"){
                target.state = "infected"
                target.element.classList.add("infected")
            }
        }
    }
}



renderGrid()

setInterval(infection, 100)
