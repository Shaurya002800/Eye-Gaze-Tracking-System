// Fit a regularized linear map to one averaged feature vector per fixation visit.
export function fit(visits) {
  const n = visits[0].features.length;
  const mean = Array(n).fill(0), scale = Array(n).fill(0);
  for (const v of visits) v.features.forEach((x,j) => mean[j] += x / visits.length);
  for (const v of visits) v.features.forEach((x,j) => scale[j] += (x-mean[j])**2 / visits.length);
  const normalize = (xs) => [1,...xs.map((x,j) => (x-mean[j])/Math.max(0.001,Math.sqrt(scale[j])))];
  const dim = n+1;
  const a = Array.from({length:dim},(_,i) => Array.from({length:dim+2},(_,j) => i===j && i>0 ? 0.5 : 0));
  for (const v of visits) {
    const x = normalize(v.features), row = [...x,...v.target];
    for(let i=0;i<dim;i++) for(let j=0;j<dim+2;j++) a[i][j]+=x[i]*row[j];
  }
  for(let i=0;i<dim;i++) {
    const pivot=a[i][i];
    for(let k=i;k<dim+2;k++) a[i][k]/=pivot;
    for(let j=0;j<dim;j++) if(j!==i) {
      const factor=a[j][i];
      for(let k=i;k<dim+2;k++) a[j][k]-=factor*a[i][k];
    }
  }
  return (features) => {
    const x=normalize(features);
    return [dim,dim+1].map(col=>x.reduce((sum,v,j)=>sum+v*a[j][col],0));
  };
}
