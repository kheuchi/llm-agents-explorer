// A deliberately small classifier. Row j stores all inputs to neuron j.
export const cues = ['cash','loan','river','fishing'];
export const sizes = [4,6,4,2];
const weights = [[[3,0.15,-0.5,0.1],
  [0.15,3,0.1,-0.5],
  [0.35,0.35,-0.1,-0.1],
  [-0.1,-0.1,0.35,0.35],
  [-0.5,0.1,3,0.15],
  [0.1,-0.5,0.15,3]],
  [[2,2,0.8,-0.4,-1,-1],
  [1,1,1.8,-1,-0.5,-0.5],
  [-0.5,-0.5,-1,1.8,1,1],
  [-1,-1,-0.4,0.8,2,2]],
  [[1.8,1.35,-0.65,-1.05],
  [-1.05,-0.65,1.35,1.8]]];
const biases = [[-1.5,-1.5,-1,-1,-1.5,-1.5], [-1.5,-1.5,-1.5,-1.5], [0,0]];
export const initialModel = () => weights.map((rows,l) => rows.map((row,j) =>
  ({weights:row.slice(), bias:biases[l][j], fn:l===2 ? 'Softmax' : 'Sigmoid'})));

export function activation(fn,z) {
  return fn==='ReLU' ? Math.max(0,z) : 1/(1+Math.exp(-z));
}

// The diagrams, plots, and inspector all read this same forward pass.
export function evaluate(model, cue) {
  const values = [cues.map((_,i) => Number(i===cue))];
  const sums = [];
  model.forEach((layer,l) => {
    const z = layer.map(node => node.weights.reduce((sum,w,k) => sum + w*values[l][k], node.bias));
    sums.push(z);
    if (l===2) {
      const exps = z.map(x => Math.exp(x-Math.max(...z)));
      values.push(exps.map(x => x/(exps[0]+exps[1])));
    } else {
      values.push(z.map((x,j)=>activation(layer[j].fn,x)));
    }
  });
  return {values,sums};
}
