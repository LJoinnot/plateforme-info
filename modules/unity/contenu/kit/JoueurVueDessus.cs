using UnityEngine;
using UnityEngine.InputSystem;

// PISTE 2D, vue de dessus : le personnage marche dans les quatre directions.
// Sur l'objet : Sprite Renderer, un Collider 2D, Rigidbody 2D (Gravity Scale = 0, Freeze Rotation Z coché).
public class JoueurVueDessus : MonoBehaviour
{
    [SerializeField] private float vitesse = 4f;

    private Rigidbody2D rb;
    private SpriteRenderer image;
    private InputAction bouger;

    void Awake()
    {
        rb = GetComponent<Rigidbody2D>();
        image = GetComponent<SpriteRenderer>();
        bouger = InputSystem.actions.FindAction("Move");
    }

    void Update()
    {
        Vector2 direction = bouger.ReadValue<Vector2>();
        rb.linearVelocity = direction * vitesse;

        // Le personnage regarde du côté où il marche
        if (direction.x > 0.1f) image.flipX = false;
        if (direction.x < -0.1f) image.flipX = true;
    }
}
