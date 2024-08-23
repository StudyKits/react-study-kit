"use client";

import { useState } from "react";

import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useConvex, useConvexAuth, useMutation, useQuery } from "convex/react";
import { List, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { useLocalStorage, useWindowSize } from "usehooks-ts";

import Banner from "@/components/Banner";
import { CopyFlashcardToDeckDialog } from "@/components/flashcards/CopyFlashcardToDeckDialog";
import { CreateDeckDialog } from "@/components/flashcards/CreateDeckDialog";
import { CreateFlashcardDialog } from "@/components/flashcards/CreateFlashcardDialog";
import { DeleteDeckDialog } from "@/components/flashcards/DeleteDeckDialog";
import { DeleteFlashcardDialog } from "@/components/flashcards/DeleteFlashcardDialog";
import { EditDeckDialog } from "@/components/flashcards/EditDeckDialog";
import { EditFlashcardDialog } from "@/components/flashcards/EditFlashcardDialog";
import { BannerVariant } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import Whiteboard from "@/components/Whiteboard";
import { standardDecks } from "@/content/flashcards/decks";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Deck, Flashcard } from "@/lib/types";
import { cn } from "@/lib/utils";

const flashcardFlipMessage = [
  { text: "Click or tap on the flashcard to flip it!" },
];
const flashcardFlipBannerType: BannerVariant = "banner-promotions";

export default function FlashcardsPage() {
  const { isAuthenticated } = useConvexAuth();
  const convex = useConvex();
  const [flashcardFlipDismissed, setFlashcardFlipDismissed] = useLocalStorage(
    `dismissed-banner-${flashcardFlipBannerType}-${flashcardFlipMessage}`,
    false,
    { initializeWithValue: false },
  );
  const { height: screenHeight, width: screenWidth } = useWindowSize();

  const customDecks = useQuery(
    api.decks.getDecks,
    isAuthenticated ? undefined : "skip",
  );
  const duplicateDeck = useMutation(api.decks.duplicateDeck);
  const duplicateFlashcard = useMutation(api.flashcards.duplicateFlashcard);
  const duplicateStandardDeck = useMutation(api.decks.duplicateStandardDeck);

  const normalizedCustomDecks: Deck[] =
    customDecks?.map(
      (deck) =>
        ({
          id: deck._id,
          shared: deck.shared,
          title: deck.title,
          type: deck.type,
        }) satisfies Deck,
    ) ?? [];
  const decks = [...standardDecks, ...normalizedCustomDecks];
  const [selectedDeckId, setSelectedDeckId] = useState(standardDecks[0].id);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewedCards, setReviewedCards] = useState<Set<string>>(new Set());
  const [toReviewCards, setToReviewCards] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<"all" | "reviewed" | "toReview">("all");
  const [hideReviewed, setHideReviewed] = useState(false);
  const [isAddToDeckDialogOpen, setIsAddToDeckDialogOpen] = useState(false);
  const [isCreateDeckDialogOpen, setIsCreateDeckDialogOpen] = useState(false);
  const [isCreateFlashcardDialogOpen, setIsCreateFlashcardDialogOpen] =
    useState(false);
  const [isDeleteDeckDialogOpen, setIsDeleteDeckDialogOpen] = useState(false);
  const [isDeleteFlashcardDialogOpen, setIsDeleteFlashcardDialogOpen] =
    useState(false);
  const [isEditFlashcardDialogOpen, setIsEditFlashcardDialogOpen] =
    useState(false);
  const [isEditDeckDialogOpen, setIsEditDeckDialogOpen] = useState(false);
  const [modifyingDeck, setModifyingDeck] = useState<Deck>();
  const [modifyingFlashcard, setModifyingFlashcard] = useState<Flashcard>();

  const isMobile = screenWidth < 768 || screenHeight < 768;

  const selectedDeck =
    decks.find((deck) => deck.id === selectedDeckId) ?? decks[0];
  const customFlashcards = useQuery(
    api.flashcards.getFlashcardsByDeck,
    selectedDeck.type === "standard"
      ? "skip"
      : {
          deckId: selectedDeckId as Id<"decks">,
        },
  );
  const normalizedCustomFlashcards: Flashcard[] =
    customFlashcards?.map(
      (flashcard) =>
        ({
          id: flashcard._id,
          answer: flashcard.answer,
          hint: flashcard.hint,
          question: flashcard.question,
          topic: flashcard.topic,
        }) satisfies Flashcard,
    ) ?? [];
  const selectedDeckCards = selectedDeck.cards ?? normalizedCustomFlashcards;
  const filteredCards = selectedDeckCards.filter((card) => {
    switch (filter) {
      case "reviewed":
        return reviewedCards.has(card.id);
      case "toReview":
        return toReviewCards.has(card.id);
      default:
      case "all":
        if (hideReviewed && reviewedCards.has(card.id)) {
          return false;
        }

        return true;
    }
  });

  // TODO: Consider enabling TypeScript's `noUncheckedIndexedAccess` to enforce stricter type
  // checks. If we do enable this, we can safely remove this cast.
  const currentCard = filteredCards[
    Math.min(currentIndex, filteredCards.length - 1)
  ] as Flashcard | undefined;

  const hasCustomDecks = !!customDecks?.length;
  const selectedDeckIsCustom = selectedDeck.type === "custom";
  const showFlashcardMore = hasCustomDecks || selectedDeckIsCustom;

  const handleDeckChange = (value: string) => {
    if (value === "_create") {
      setIsCreateDeckDialogOpen(true);
      return;
    }

    setToReviewCards(new Set());
    setReviewedCards(new Set());
    setSelectedDeckId(value);
  };

  const handleFilterChange = (newFilter: "all" | "reviewed" | "toReview") => {
    setFilter(newFilter);
    setCurrentIndex(0);
  };

  const handleShowReviewedChange = () => {
    setHideReviewed((hideReviewed) => !hideReviewed);
    setCurrentIndex(0);
  };

  const flipCard = () => {
    if (!flashcardFlipDismissed) {
      setFlashcardFlipDismissed(true);
    }

    setFlipped(!flipped);
  };

  const goToPrevCard = () => {
    setFlipped(false);
    setCurrentIndex((prevIndex) => {
      const totalCards = filteredCards.length;
      return (prevIndex - 1 + totalCards) % totalCards;
    });
  };

  const goToNextCard = () => {
    setFlipped(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredCards.length);
  };

  const markAsKnow = () => {
    if (!currentCard) {
      return;
    }

    const updatedReviewedCards = new Set(reviewedCards.add(currentCard.id));
    const updatedToReviewCards = new Set(toReviewCards);
    updatedToReviewCards.delete(currentCard.id);

    setReviewedCards(updatedReviewedCards);
    setToReviewCards(updatedToReviewCards);

    goToNextCard();
  };

  const markAsToReview = () => {
    if (!currentCard) {
      return;
    }

    const updatedToReviewCards = new Set(toReviewCards.add(currentCard.id));
    const updatedReviewedCards = new Set(reviewedCards);
    updatedReviewedCards.delete(currentCard.id);

    setToReviewCards(updatedToReviewCards);
    setReviewedCards(updatedReviewedCards);

    goToNextCard();
  };

  const handleCopyToDeckSelect = (flashcard: Flashcard) => () => {
    setModifyingFlashcard(flashcard);
    setIsAddToDeckDialogOpen(true);
  };

  const handleCreateNewFlashcardClick = () => {
    setIsCreateFlashcardDialogOpen(true);
  };

  const handleDeleteDeckSelect = (deck: Deck) => () => {
    setModifyingDeck(deck);
    setIsDeleteDeckDialogOpen(true);
  };

  const handleDeleteFlashcardSelect = (flashcard: Flashcard) => () => {
    setModifyingFlashcard(flashcard);
    setIsDeleteFlashcardDialogOpen(true);
  };

  const handleDuplicateDeckSelect = (deck: Deck) => async () => {
    try {
      const duplicatedDeckId = await duplicateDeck({
        id: deck.id as Id<"decks">,
      });
      const duplicatedDeck = await convex.query(api.decks.getDeck, {
        id: duplicatedDeckId,
      });

      if (duplicatedDeck) {
        toast.success(`Deck "${duplicatedDeck.title}" created!`);
      }
    } catch (error) {
      console.error(error);
      toast.error(`Error duplicating deck!`);
    }
  };

  const handleDuplicateFlashcardSelect = (flashcard: Flashcard) => async () => {
    try {
      const duplicatedFlashcardId = await duplicateFlashcard({
        id: flashcard.id as Id<"flashcards">,
        deckId: selectedDeck.id as Id<"decks">,
      });
      const duplicatedFlashcard = await convex.query(
        api.flashcards.getFlashcard,
        { id: duplicatedFlashcardId },
      );

      if (duplicatedFlashcard) {
        toast.success(`Flashcard duplicated!`);
      }
    } catch (error) {
      console.error(error);
      toast.error(`Error duplicating flashcard!`);
    }
  };

  const handleDuplicateStandardDeckSelect = (deck: Deck) => async () => {
    try {
      const duplicatedDeckId = await duplicateStandardDeck({
        cards: deck.cards?.map(({ id, resources, ...card }) => card) ?? [],
        title: deck.title,
      });
      const duplicatedDeck = await convex.query(api.decks.getDeck, {
        id: duplicatedDeckId,
      });

      if (duplicatedDeck) {
        toast.success(`Deck "${duplicatedDeck.title}" created!`);
      }
    } catch (error) {
      console.error(error);
      toast.error(`Error duplicating deck!`);
    }
  };

  const handleEditDeckSelect = (deck: Deck) => () => {
    setModifyingDeck(deck);
    setIsEditDeckDialogOpen(true);
  };

  const handleEditFlashcardSelect = (flashcard: Flashcard) => () => {
    setModifyingFlashcard(flashcard);
    setIsEditFlashcardDialogOpen(true);
  };

  const renderFlashcardsList = () => {
    return (
      <div className="h-full w-full overflow-y-auto">
        <div className="flex flex-col p-4">
          <Label className="mb-2">Flashcard Deck:</Label>
          <Select
            defaultValue="1"
            onValueChange={handleDeckChange}
            value={selectedDeck.id}
          >
            <SelectTrigger className="">
              <SelectValue placeholder="Decks">
                {selectedDeck.title}
              </SelectValue>
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectGroup>
                <SelectLabel>Standard Decks</SelectLabel>
                {standardDecks.map((deck) => (
                  <div className="flex items-center" key={deck.id}>
                    <SelectItem value={deck.id}>{deck.title}</SelectItem>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          className="-my-2 h-full w-8 p-2"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="start"
                        side="right"
                        sideOffset={-1}
                      >
                        {isAuthenticated && (
                          <DropdownMenuItem
                            onSelect={handleDuplicateStandardDeckSelect(deck)}
                          >
                            Duplicate
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </SelectGroup>
              {!!customDecks?.length && (
                <SelectGroup>
                  <SelectSeparator />
                  <SelectLabel>Custom Decks</SelectLabel>
                  {normalizedCustomDecks.map((deck) => (
                    <div className="flex items-center" key={deck.id}>
                      <SelectItem overrideItemText value={deck.id}>
                        <div className="flex items-center justify-between">
                          <p>{deck.title}</p>
                        </div>
                      </SelectItem>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            className="-my-2 h-full w-8 p-2"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align="start"
                          side="right"
                          sideOffset={-1}
                        >
                          <DropdownMenuItem
                            onSelect={handleEditDeckSelect(deck)}
                          >
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={handleDeleteDeckSelect(deck)}
                          >
                            Delete
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={handleDuplicateDeckSelect(deck)}
                          >
                            Duplicate
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </SelectGroup>
              )}
              {isAuthenticated && (
                <>
                  <SelectSeparator />
                  <SelectItem overrideItemText value="_create">
                    <span className="font-semibold">New Deck</span>
                  </SelectItem>
                </>
              )}
            </SelectContent>
          </Select>
          <CreateDeckDialog
            open={isCreateDeckDialogOpen}
            onOpenChange={setIsCreateDeckDialogOpen}
          />
          <CreateFlashcardDialog
            deck={selectedDeck}
            open={isCreateFlashcardDialogOpen}
            onOpenChange={setIsCreateFlashcardDialogOpen}
          />
          {modifyingDeck && (
            <>
              <DeleteDeckDialog
                deck={modifyingDeck}
                open={isDeleteDeckDialogOpen}
                onOpenChange={setIsDeleteDeckDialogOpen}
              />
              <EditDeckDialog
                deck={modifyingDeck}
                open={isEditDeckDialogOpen}
                onOpenChange={setIsEditDeckDialogOpen}
              />
            </>
          )}
          {modifyingFlashcard && (
            <>
              <CopyFlashcardToDeckDialog
                decks={normalizedCustomDecks}
                flashcard={modifyingFlashcard}
                open={isAddToDeckDialogOpen}
                onOpenChange={setIsAddToDeckDialogOpen}
              />
              <DeleteFlashcardDialog
                flashcard={modifyingFlashcard}
                open={isDeleteFlashcardDialogOpen}
                onOpenChange={setIsDeleteFlashcardDialogOpen}
              />
              <EditFlashcardDialog
                flashcard={modifyingFlashcard}
                open={isEditFlashcardDialogOpen}
                onOpenChange={setIsEditFlashcardDialogOpen}
              />
            </>
          )}
        </div>

        <div className="flex flex-col p-4">
          <Label className="mb-2">Filter:</Label>
          <Select onValueChange={handleFilterChange} value={filter}>
            <SelectTrigger>
              <SelectValue placeholder="All Cards" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cards</SelectItem>
              <SelectItem value="reviewed">Reviewed</SelectItem>
              <SelectItem value="toReview">To Review</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-4 flex items-center justify-start space-x-2 pl-4 pr-4">
          <Switch
            checked={hideReviewed}
            disabled={filter !== "all"}
            id="hide-Reviewed"
            onCheckedChange={handleShowReviewedChange}
          />
          <Label htmlFor="hide-Reviewed">Hide Reviewed in list below</Label>
        </div>

        <div className="mb-4 flex p-4">
          <div className="flex w-full flex-col space-y-2">
            {filteredCards.map((flashcard, index) => (
              <Card
                className={cn(
                  "cursor-pointer p-2",
                  { "bg-muted": currentIndex === index },
                  reviewedCards.has(flashcard.id)
                    ? cn("bg-green-400 text-[#070503] hover:bg-green-200", {
                        "bg-green-200": currentIndex === index,
                      })
                    : toReviewCards.has(flashcard.id)
                      ? cn("bg-red-400 text-[#070503] hover:bg-red-200", {
                          "bg-red-200": currentIndex === index,
                        })
                      : "hover:bg-accent",
                )}
                key={flashcard.id}
                onClick={() => setCurrentIndex(index)}
              >
                <div className="flex justify-between">
                  <p>{flashcard.topic}</p>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      {showFlashcardMore && (
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      )}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {selectedDeckIsCustom && (
                        <>
                          <DropdownMenuItem
                            onSelect={handleEditFlashcardSelect(flashcard)}
                          >
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={handleDeleteFlashcardSelect(flashcard)}
                          >
                            Delete
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={handleDuplicateFlashcardSelect(flashcard)}
                          >
                            Duplicate
                          </DropdownMenuItem>
                        </>
                      )}
                      {hasCustomDecks && (
                        <DropdownMenuItem
                          onSelect={handleCopyToDeckSelect(flashcard)}
                        >
                          Copy to Deck
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-2">
                  <p className="line-clamp-3 text-xs font-light">
                    {flashcard.question}
                  </p>
                </div>
              </Card>
            ))}
            {selectedDeckIsCustom && (
              <Card
                className={cn("cursor-pointer p-2 hover:bg-accent")}
                onClick={handleCreateNewFlashcardClick}
              >
                <div className="flex justify-center">
                  <span className="font-medium">New Flashcard</span>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderFlashcardViewer = () => {
    return (
      <div className="flex h-full flex-col overflow-hidden p-4">
        <div className="flex justify-between px-4 pb-4">
          <div className="flex items-center space-x-2 text-red-500">
            <span className="text-xs font-semibold">{toReviewCards.size}</span>
            <span className="text-xs font-semibold">To Review</span>
          </div>
          <span className="text-md mx-2 text-center font-semibold">
            {currentCard?.topic}
          </span>
          <div className="flex items-center space-x-2 text-green-500">
            <span className="text-xs font-semibold">{reviewedCards.size}</span>
            <span className="text-xs font-semibold">Reviewed</span>
          </div>
        </div>
        <Banner
          className="mb-2"
          message={flashcardFlipMessage}
          type={flashcardFlipBannerType}
        />
        <Card className="flex h-full w-full flex-col justify-between overflow-auto rounded-lg p-4 shadow-md">
          <div
            onClick={flipCard}
            className="flex flex-1 cursor-pointer flex-col items-center justify-center"
          >
            {flipped ? (
              <>
                <div className="text-center text-xl font-semibold">
                  {currentCard?.answer}
                </div>
                {currentCard?.resources && (
                  <div className="mt-4">
                    {currentCard.resources.map((resource, index) => (
                      <a
                        key={index}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-blue-500 hover:text-blue-600"
                      >
                        {resource.title}
                      </a>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center text-xl font-semibold">
                {currentCard?.question}
              </div>
            )}
          </div>
          <div className="mt-4 flex justify-center space-x-4">
            <Button
              onClick={markAsToReview}
              className="rounded-lg border p-3 hover:bg-red-300"
              variant={"secondary"}
            >
              <XMarkIcon className="h-7 w-7 text-red-500" />
            </Button>
            <Button
              onClick={markAsKnow}
              className="rounded-lg border p-3 hover:bg-green-300"
              variant={"secondary"}
            >
              <CheckIcon className="h-7 w-7 text-green-500" />
            </Button>
          </div>
        </Card>
        <div className="flex justify-between p-4">
          <Button
            className="flex items-center space-x-2 text-sm"
            variant={"secondary"}
            onClick={goToPrevCard}
          >
            Prev
          </Button>
          <Button
            onClick={flipCard}
            className="rounded-lg border p-3 hover:bg-green-300"
            variant={"secondary"}
          >
            Flip Card
          </Button>
          <Button
            className="flex items-center space-x-2 text-sm"
            variant={"secondary"}
            onClick={goToNextCard}
          >
            Next
          </Button>
        </div>
      </div>
    );
  };

  const renderWhiteboard = () => {
    return (
      <div className="flex h-full flex-col p-4">
        <span className="mb-2 text-center text-sm font-semibold">
          Whiteboard
        </span>
        <Whiteboard />
      </div>
    );
  };

  if (isMobile) {
    return (
      <div className="flex h-full w-full flex-col">
        {renderFlashcardViewer()}
        <div className="flex justify-center">
          <Drawer>
            <DrawerTrigger asChild>
              <Button className="mb-2" variant="secondary" size="xs">
                <List className="mr-2 h-4 w-4" /> Flashcards list
              </Button>
            </DrawerTrigger>
            <DrawerContent className="h-4/5 p-2">
              <div className="mt-4 overflow-auto">{renderFlashcardsList()}</div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full">
      <ResizablePanelGroup direction="horizontal" className="flex-grow">
        <ResizablePanel
          defaultSize={25}
          minSize={20}
          className="flex flex-col overflow-hidden"
        >
          {renderFlashcardsList()}
        </ResizablePanel>
        <ResizableHandle className="bg-muted" />
        <ResizablePanel
          defaultSize={75}
          minSize={50}
          className="flex flex-col overflow-hidden"
        >
          <ResizablePanelGroup
            direction="vertical"
            className="h-full flex-grow"
          >
            <ResizablePanel
              defaultSize={70}
              minSize={40}
              className="flex flex-col overflow-hidden"
            >
              {renderFlashcardViewer()}
            </ResizablePanel>
            <ResizableHandle className="bg-muted" />
            <ResizablePanel
              defaultSize={30}
              minSize={20}
              className="flex flex-col overflow-hidden"
            >
              {renderWhiteboard()}
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
