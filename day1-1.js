const data = [] // Puzzle input goes here
const mostFreq = []
for(let i = 0; i < data.length; i++) {
    const key = mostFreq.findIndex(item => item.key === `${data[i]}`)
    if(key !== -1) {
        // consol,e.log(key,mostFreq[key])
        mostFreq[key].value = mostFreq[key].value + 1
    } else {
        mostFreq.push({key: `${data[i]}`, value: 1})
        // consol,e.log(mostFreq)
    }
}
mostFreq.sort((a, b) => b.value - a.value)

console.log(mostFreq.slice(0, 3))
console.log(mostFreq[0].key * mostFreq[1].key * mostFreq[2].key)
