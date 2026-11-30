import { EventBus } from '../EventBus';
import { Input, Scene } from 'phaser';

type GameOutcome = 'win' | 'game-over';

interface GameOverData
{
    outcome: GameOutcome;
    score: number;
}

export class GameOver extends Scene
{
    private outcome: GameOutcome = 'game-over';
    private score = 0;
    private spaceKey?: Phaser.Input.Keyboard.Key;
    private enterKey?: Phaser.Input.Keyboard.Key;
    private readonly restartWithPointer = (): void =>
    {
        this.restartGame();
    };

    constructor ()
    {
        super('GameOver');
    }

    init (data: GameOverData): void
    {
        this.outcome = data.outcome;
        this.score = data.score;
    }

    create (): void
    {
        this.cameras.main.setBackgroundColor(this.outcome === 'win' ? 0x087f5b : 0x8b1e2d);

        const title = this.outcome === 'win' ? 'You Win!' : 'Game Over';
        this.add.text(this.scale.width / 2, this.scale.height / 2 - 70, title, {
            fontFamily: 'Arial Black',
            fontSize: '64px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);

        this.add.text(this.scale.width / 2, this.scale.height / 2 + 5, `Final Score: ${this.score}`, {
            fontFamily: 'Arial',
            fontSize: '30px',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5);

        this.add.text(this.scale.width / 2, this.scale.height / 2 + 75, 'Click or press SPACE to restart', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5);

        this.spaceKey = this.input.keyboard?.addKey(Input.Keyboard.KeyCodes.SPACE);
        this.enterKey = this.input.keyboard?.addKey(Input.Keyboard.KeyCodes.ENTER);
        this.input.on('pointerdown', this.restartWithPointer);
        this.events.once('shutdown', this.cleanupInputs, this);

        EventBus.emit('current-scene-ready', this);
    }

    update (): void
    {
        if (this.spaceKey?.isDown || this.enterKey?.isDown)
        {
            this.restartGame();
        }
    }

    private restartGame (): void
    {
        this.scene.start('Game');
    }

    private cleanupInputs (): void
    {
        this.input.off('pointerdown', this.restartWithPointer);
        if (this.spaceKey)
        {
            this.input.keyboard?.removeKey(this.spaceKey, true);
            this.spaceKey = undefined;
        }
        if (this.enterKey)
        {
            this.input.keyboard?.removeKey(this.enterKey, true);
            this.enterKey = undefined;
        }
    }
}
