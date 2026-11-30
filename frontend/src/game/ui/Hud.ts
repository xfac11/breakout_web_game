import { GameObjects, Scene } from 'phaser';
import { GameState } from '../GameState';

export class Hud
{
    private readonly scoreText: GameObjects.Text;
    private readonly livesText: GameObjects.Text;

    constructor (scene: Scene)
    {
        this.scoreText = scene.add.text(24, 18, '', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        }).setDepth(100);

        this.livesText = scene.add.text(scene.scale.width - 24, 18, '', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(1, 0).setDepth(100);
    }

    update (state: GameState): void
    {
        this.scoreText.setText(`Score: ${state.score}`);
        this.livesText.setText(`Lives: ${state.lives}`);
    }

    destroy (): void
    {
        this.scoreText.destroy();
        this.livesText.destroy();
    }
}
