const data = [57,57,55,57,76,78,57,45,43,78,43,76,43,78,57,45,57,76,43,43]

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

console.log(mostFreq)
const leastFreq = mostFreq.slice(mostFreq.length - 3, mostFreq.length)
console.log(leastFreq)
console.log(leastFreq[0].key * leastFreq[1].key * leastFreq[2].key)
