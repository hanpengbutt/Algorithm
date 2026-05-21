function solution(land) {
    const n = land.length
    const m = land[0].length
    
    const result = new Array(m).fill(0)
    const visited = new Array(n).fill(0).map(() => new Array(m).fill(0))
    const vector = [[-1, 0], [1, 0], [0, -1], [0, 1]]
    
    function bfs(row, col) {
        const colIdxs = new Set([col])
        const queue= [[row, col]]
        let idx = 0
        visited[row][col] = 1
        
        while(idx < queue.length) {
            const [nowRow, nowCol] = queue[idx++]
            
            vector.forEach(([dr, dc]) => {
                const nextRow = nowRow + dr
                const nextCol = nowCol + dc
                
                if(-1 < nextRow && 
                   nextRow < n && 
                   -1 < nextCol &&
                   nextCol < m &&
                   !visited[nextRow][nextCol] &&
                   land[nextRow][nextCol]
                  ) {
                    colIdxs.add(nextCol)
                    queue.push([nextRow, nextCol])
                    visited[nextRow][nextCol] = 1
                }
            })
            
        }
        
        return [queue.length, colIdxs]
    }
    
    for(let row = 0; row < n; row++) {
        for(let col = 0; col < m; col++) {
            if(!visited[row][col] && land[row][col]) {
                const [size, colIdxs] = bfs(row, col)
                
                for(const colIdx of colIdxs) {
                    result[colIdx] += size
                }
            }
        }
    }
    
    return Math.max(...result)
}