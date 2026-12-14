export function descendingTriangle(n: number): string[] {
    const result: string[] = [];
    for (let i = n; i >= 0; i--){
        let line: string = "";
        
        for (let j = n; j > 0; j--){
            line += '*';
        }
        result.push(line);
    }
    console.log(result.join('\n'));
    return result;
}