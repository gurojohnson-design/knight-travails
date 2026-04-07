const moves = [
    [1, 2], [2, 1], [2, -1], [1, -2],
    [-1, -2], [-2, -1], [-2, 1], [-1, 2]
];



export function knightMoves(start, end) {
    // send the starting point to queue and start the path
    const queue = [[start, [start]]];

    while (queue.length) {
        // destructure path to check next moves, cover up new steps with 'path' label
        const [current, path] = queue.shift();

        // breakout if we find it
        if (current[0] === end[0] && current[1] === end[1]) {
            console.log(`Reached in ${path.length - 1} moves`);
            console.log(path);
            return path;
        }

        // log where we've been and don't duplicate in path
        const visited = new Set();
        visited.add(start.toString());

        // next step in path and add back to queue so loop continues
        for (const [dx, dy] of moves) {
            const next = [current[0] + dx, current[1] + dy];
            if (next[0] >= 0 && next[0] < 8 && next[1] >= 0 && next[1] < 8) {
                if (!visited.has(next.toString())) {
                    visited.add(next.toString());
                    queue.push([next, [...path, next]]);
                }
            }
        }
    }
}






/*  
console.log(`You made it in ${numberOfMoves} moves! Here's your path: ${arryOfCoordinatesOnPath})




> knightMoves([3,3],[4,3])
  => You made it in 3 moves!  Here's your path:
    [3,3]
    [4,5]
    [2,4]
    [4,3]
*/