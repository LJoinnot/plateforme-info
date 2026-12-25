using UnityEngine;
using UnityEngine.InputSystem;

// PISTE 2D, vue de côté : gauche, droite et saut.
// Sur l'objet : Sprite Renderer, un Collider 2D, Rigidbody 2D (Freeze Rotation Z coché).
// Crée un enfant vide « Pieds » sous les chaussures et glisse-le dans la case Pieds.
// Mets tes sols sur un Layer « Sol » et choisis-le dans la case Calque Sol.
public class JoueurPlateforme : MonoBehaviour
{
    [SerializeField] private float vitesse = 5f;
    [SerializeField] private float forceSaut = 9f;
    [SerializeField] private Transform pieds;
    [SerializeField] private LayerMask calqueSol;

    private Rigidbody2D rb;
    private InputAction bouger;
    private InputAction sauter;

    void Awake()
    {
        rb = GetComponent<Rigidbody2D>();
        bouger = InputSystem.actions.FindAction("Move");
        sauter = InputSystem.actions.FindAction("Jump");
    }

    void Update()
    {
        float x = bouger.ReadValue<Vector2>().x;
        rb.linearVelocity = new Vector2(x * vitesse, rb.linearVelocity.y);

        bool auSol = Physics2D.OverlapCircle(pieds.position, 0.15f, calqueSol);
        if (auSol && sauter.WasPressedThisFrame())
        {
            rb.linearVelocity = new Vector2(rb.linearVelocity.x, forceSaut);
        }
    }
}
