
export enum ComponentType {
    SOURCE = 'SOURCE',
    RESISTOR = 'RESISTOR',
    WIRE = 'WIRE',
    AMMETER = 'AMMETER',
    VOLTMETER = 'VOLTMETER',
}

export interface CircuitComponent {
    id: string;
    type: ComponentType;
    value: number;
    label: string;
    x: number;
    y: number;
}
