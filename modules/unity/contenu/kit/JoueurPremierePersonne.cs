using UnityEngine;
using UnityEngine.InputSystem;

// PISTE 3D : marcher et regarder autour de soi avec la souris.
// Sur le joueur : Character Controller. La caméra est son ENFANT, à hauteur des yeux (y = 0.6).
// Glisse la caméra dans la case Yeux.
public class JoueurPremierePersonne : MonoBehaviour
{
    [SerializeField] private float vitesse = 3.5f;
    [SerializeField] private float sensibilite = 0.1f;
    [SerializeField] private Transform yeux;

    private CharacterController corps;
    private InputAction bouger;
    private InputAction regarder;
    private float vitesseVerticale = 0f;
    private float hautBas = 0f;

    void Awake()
    {
        corps = GetComponent<CharacterController>();
        bouger = InputSystem.actions.FindAction("Move");
        regarder = InputSystem.actions.FindAction("Look");
    }

    void Start()
    {
        Cursor.lockState = CursorLockMode.Locked; // Échap libère la souris dans l'éditeur
    }

    void Update()
    {
        // Regarder : le corps tourne à gauche et à droite, les yeux montent et descendent
        Vector2 souris = regarder.ReadValue<Vector2>() * sensibilite;
        transform.Rotate(0f, souris.x, 0f);
        hautBas = Mathf.Clamp(hautBas - souris.y, -80f, 80f);
        yeux.localRotation = Quaternion.Euler(hautBas, 0f, 0f);

        // Marcher : devant et à droite DU JOUEUR, pas du monde
        Vector2 touches = bouger.ReadValue<Vector2>();
        Vector3 pas = transform.right * touches.x + transform.forward * touches.y;

        // Tomber : le Character Controller n'a pas de gravité à lui
        if (corps.isGrounded && vitesseVerticale < 0f) vitesseVerticale = -2f;
        vitesseVerticale += -9.81f * Time.deltaTime;

        corps.Move((pas * vitesse + Vector3.up * vitesseVerticale) * Time.deltaTime);
    }
}
