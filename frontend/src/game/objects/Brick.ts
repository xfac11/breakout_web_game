import { GameObjects, Scene } from 'phaser';

export class Brick extends GameObjects.Rectangle
{
    private hitPoints: number;
    private readonly maximumHitPoints: number;
    private readonly baseColor: number;

    constructor (
        scene: Scene,
        x: number,
        y: number,
        width = 72,
        height = 28,
        hitPoints = 1
    )
    {
        super(scene, x, y, width, height, Brick.colorForHitPoints(hitPoints));

        this.maximumHitPoints = hitPoints;
        this.hitPoints = hitPoints;
        this.baseColor = this.fillColor;
        this.setOrigin(0.5);
        this.setStrokeStyle(2, 0xffffff);
        scene.add.existing(this);
    }

    get remainingHits (): number
    {
        return this.hitPoints;
    }

    get destroyedByHits (): boolean
    {
        return this.hitPoints <= 0;
    }

    hit (): boolean
    {
        if (this.destroyedByHits)
        {
            return false;
        }

        this.hitPoints -= 1;
        if (this.hitPoints <= 0)
        {
            this.destroy();
            return true;
        }

        const damageRatio = 1 - this.hitPoints / this.maximumHitPoints;
        this.setFillStyle(Brick.blendWithWhite(this.baseColor, damageRatio * 0.45));
        return false;
    }

    private static colorForHitPoints (hitPoints: number): number
    {
        if (hitPoints >= 3)
        {
            return 0xb84a5a;
        }
        if (hitPoints === 2)
        {
            return 0xe09b3d;
        }
        return 0x4fa7d8;
    }

    private static blendWithWhite (color: number, amount: number): number
    {
        const red = (color >> 16) & 0xff;
        const green = (color >> 8) & 0xff;
        const blue = color & 0xff;
        const blend = (channel: number): number => Math.round(channel + (255 - channel) * amount);

        return (blend(red) << 16) | (blend(green) << 8) | blend(blue);
    }
}
