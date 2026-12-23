using UnityEngine;
using UnityEngine.Events;
using UnityEngine.InputSystem;

// PISTES 2D et ISO : « Appuie sur E » près d'un objet (porte, casier, professeur…).
// Sur l'objet : un Collider 2D plus grand que lui, Is Trigger coché. Le joueur porte le tag Player.
// Dans l'Inspector, « Quand On Appuie » : clique sur + et choisis l'objet et la fonction à lancer.
public class ZoneInteraction2D : MonoBehaviour
{
    [SerializeField] private GameObject bulle; // le petit texte « E », facultatif
    [SerializeField] private UnityEvent quandOnAppuie;

    private bool joueurProche = false;
    private InputAction agir;

    void Awake()
    {
        agir = InputSystem.actions.FindAction("Interact");
        if (bulle != null) bulle.SetActive(false);
    }

    void Update()
    {
        if (joueurProche && agir.WasPressedThisFrame()) quandOnAppuie.Invoke();
    }

    void OnTriggerEnter2D(Collider2D autre)
    {
        if (autre.CompareTag("Player")) Proche(true);
    }

    void OnTriggerExit2D(Collider2D autre)
    {
        if (autre.CompareTag("Player")) Proche(false);
    }

    private void Proche(bool oui)
    {
        joueurProche = oui;
        if (bulle != null) bulle.SetActive(oui);
    }
}
