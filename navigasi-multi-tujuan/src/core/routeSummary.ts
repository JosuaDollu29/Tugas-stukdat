export interface RouteInstruction {
  distance: number;
  time: number;
  type?: string;
}

export function getLegDistances(instructions: RouteInstruction[], waypointCount: number): number[] {
  const distances: number[] = [];
  let currentLegDistance = 0;

  for (const instruction of instructions) {
    currentLegDistance += instruction.distance;
    if (instruction.type === 'WaypointReached' || instruction.type === 'DestinationReached') {
      distances.push(currentLegDistance);
      currentLegDistance = 0;
    }
  }

  return distances.length === waypointCount - 1 ? distances : [];
}
