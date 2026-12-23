using UnityEngine;
using UnityEngine.InputSystem;

// PISTE 2D ISO : le personnage glisse le long des losanges du sol.
// Sur l'objet : Sprite Renderer, Rigidbody 2D (Gravity Scale = 0, Freeze Rotation Z), un petit Collider 2D AUX PIEDS.
public class JoueurIso : MonoBehaviour
{
    [SerializeField] private float vitesse = 3f;
    [SerializeField] private bool suivreLesCases = true;

    private Rigidbody2D rb;
    private InputAction bouger;

    void Awake()
    {
        rb = GetComponent<Rigidbody2D>();
        bouger = InputSystem.actions.FindAction("Move");
    }

    void Update()
    {
        Vector2 t = bouger.ReadValue<Vector2>();
        Vector2 direction;

        if (suivreLesCases)
        {
            // Droite = en haut à droite de l'écran, haut = en haut à gauche : on suit les bords des cases
            direction = new Vector2(t.x - t.y, (t.x + t.y) * 0.5f);
        }
        else
        {
            // Haut = haut de l'écran. Le vertical est écrasé de moitié, comme les cases
            direction = new Vector2(t.x, t.y * 0.5f);
        }

        rb.linearVelocity = direction * vitesse;
    }
}
