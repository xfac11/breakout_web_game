import { Scene } from 'phaser';
import { Brick } from './Brick';

export type BrickLayoutDefinition = number[][];

export class BrickLayout
{
    readonly bricks: Brick[] = [];

    constructor (
        scene: Scene,
        layout: BrickLayoutDefinition = BrickLayout.defaultLayout,
        startX = 512,
        startY = 150,
        brickWidth = 72,
        brickHeight = 28,
        gapX = 8,
        gapY = 8
    )
    {
        const rowCount = layout.length;
        const columnCount = Math.max(0, ...layout.map(row => row.length));
        const layoutWidth = columnCount * brickWidth + (columnCount - 1) * gapX;

        for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1)
        {
            const row = layout[rowIndex];
            const rowWidth = row.length * brickWidth + (row.length - 1) * gapX;
            const firstX = startX - layoutWidth / 2 + (layoutWidth - rowWidth) / 2 + brickWidth / 2;

            for (let columnIndex = 0; columnIndex < row.length; columnIndex += 1)
            {
                const hitPoints = row[columnIndex];
                if (hitPoints > 0)
                {
                    const x = firstX + columnIndex * (brickWidth + gapX);
                    const y = startY + rowIndex * (brickHeight + gapY);
                    this.bricks.push(new Brick(scene, x, y, brickWidth, brickHeight, hitPoints));
                }
            }
        }
    }

    get activeBricks (): Brick[]
    {
        return this.bricks.filter(brick => !brick.destroyedByHits && brick.scene);
    }

    get allDestroyed (): boolean
    {
        return this.bricks.every(brick => brick.destroyedByHits);
    }

    get remainingBrickCount (): number
    {
        return this.bricks.filter(brick => !brick.destroyedByHits).length;
    }

    static readonly testLayout: BrickLayoutDefinition = [
        [1, 1],
        [2, 1]
    ];

    private static readonly defaultLayout: BrickLayoutDefinition = [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        [1, 1, 3, 3, 1, 1, 1, 1, 3, 3, 1, 1],
        [1, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1]
    ];
}
