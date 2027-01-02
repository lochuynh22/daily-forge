import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { traceTopics } from '../trace-topics.js';
import { traceCases } from '../trace-cases.js';

const directory = mkdtempSync(join(tmpdir(),'daily-forge-java-'));
try {
  const branches = Object.entries(traceTopics).map(([id,topic]) =>
    'case "' + id + '" -> ' + topic.expression + ';').join('\n');
  const program = `import java.util.Scanner;
class Verify {
  static int evaluate(String name, int a, int b) {
    return switch (name) {
      ${branches}
      default -> throw new IllegalArgumentException(name);
    };
  }
  public static void main(String[] args) {
    Scanner input = new Scanner(System.in);
    while (input.hasNext()) System.out.println(evaluate(input.next(),input.nextInt(),input.nextInt()));
  }
}`;
  const source = join(directory,'Verify.java');
  writeFileSync(source,program);
  const lines = traceCases.map(([id,a,b]) => [id,a,b].join(' '));
  const result = execFileSync('java',[source],{input:lines.join('\n'),encoding:'utf8'}).trim().split(/\r?\n/);
  if (result.length !== traceCases.length) throw new Error('Missing Java results');
  traceCases.forEach(([id,a,b,answer],i) => {
    if (result[i] !== String(answer)) throw new Error([id,a,b,answer,result[i]].join(' / '));
  });
  console.log('JDK verified ' + result.length + ' published answers.');
} finally {
  rmSync(directory,{recursive:true,force:true});
}
