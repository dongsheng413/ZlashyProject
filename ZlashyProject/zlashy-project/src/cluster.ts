import cluster from 'cluster';

export function BootStrap(instance: { start: () => void }) {
  //用于区分集群和单进程，此处不做过多处理
  if (instance) {
    instance.start();
  }
}
